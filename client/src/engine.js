// All cameras share the orthographic projection used by the static renders.
// Coordinates use metres, +Y is up. Depth-only ghost pass removes internal edges.
async function renderer(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
  if(!gl||!window.DecompressionStream)return null;
  const db=gl.getExtension('WEBGL_debug_renderer_info');
  const software=db&&/llvmpipe|swiftshader|software/i.test(gl.getParameter(db.UNMASKED_RENDERER_WEBGL));
  const response=await fetch('/media/kitchen.dat');
  if(!response.ok)return null;
  let data=await response.arrayBuffer();
  if(new Uint8Array(data,0,1)[0]===31)data=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const [nv,...counts]=new Uint32Array(data,0,6);
  const p=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,'#version 300 es\nprecision highp float;\nprecision highp int;\n'+src);
    gl.compileShader(shader);gl.attachShader(p,shader);
  }
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join('\n'));
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(data,24,nv*14),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(data,24+nv*14),gl.STATIC_DRAW);
  [[3,gl.SHORT,0],[3,gl.BYTE,6],[4,gl.UNSIGNED_BYTE,9]].forEach(([n,type,off],i)=>{
    gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,type,false,14,off);
  });
  const uni=Object.fromEntries(['camera','frame','pivot','explode','clock','ghost'].map(k=>[k,gl.getUniformLocation(p,k)]));
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.clearColor(0,0,0,0);
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const total=counts.reduce((s,k)=>s+k,0);
  return {software,draw(pose,axes,now,active){
    const [yaw,pitch,span,level,xray,lift]=pose;
    const w=Math.max(200,Math.min(software&&active?720:1660,Math.round(canvas.clientWidth*Math.min(2.25,devicePixelRatio||1))));
    const h=Math.round(w/1.1);
    if(canvas.width!==w){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(uni.camera,false,axes);gl.uniform4f(uni.frame,2/span,2.2/span,0,0);
    gl.uniform3f(uni.pivot,0,level,0);gl.uniform1f(uni.clock,now*.001);
    gl.uniform3f(uni.explode,lift,xray,0);
    gl.uniform1f(uni.ghost,0);
    if(xray<.001){gl.drawElements(gl.TRIANGLES,total,gl.UNSIGNED_INT,0);return}
    const lower=counts[0]+counts[1];
    gl.drawElements(gl.TRIANGLES,lower,gl.UNSIGNED_INT,0);
    function fadePass(first,count,strength){
      gl.uniform1f(uni.ghost,1);gl.uniform3f(uni.explode,lift,strength,0);
      gl.colorMask(false,false,false,false);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,first*4);
      gl.colorMask(true,true,true,true);
      gl.enable(gl.BLEND);gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,first*4);gl.disable(gl.BLEND);
    }
    if(xray<.985)fadePass(lower,counts[2]+counts[3],xray*1.34);
    fadePass(total-counts[4],counts[4],xray);
  }};
}
