import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Factory,
  Building2,
  Grid3X3,
  Hospital,
  ChefHat,
  Clock,
  Wrench,
  Building,
  Droplets,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import sewerScopeImg from "../assets/sewer-scope-video.png";
import emergencyLeakImg from "../assets/emergency-leak.png";
import tileRepairImg from "../assets/tile-repair.png";
import groutImg from "../assets/grout.png";
import waterproofImg from "../assets/waterproof.png";
import hydroJettingPhoto from "../assets/service-gallery/hydro-jetting.webp";
import hydroDrainCleaningPhoto from "../assets/service-gallery/hydro-drain-cleaning.webp";
import mainSewerPhoto1 from "../assets/service-gallery/main-sewer-1.webp";
import mainSewerPhoto2 from "../assets/service-gallery/main-sewer-2.webp";
import mainSewerPhoto3 from "../assets/service-gallery/main-sewer-3.webp";
import restaurantFixturePhoto1 from "../assets/service-gallery/restaurant-fixtures-1.webp";
import restaurantFixturePhoto2 from "../assets/service-gallery/restaurant-fixtures-2.webp";
import restaurantGasTankPhoto from "../assets/service-gallery/restaurant-gas-tank.webp";
import sewerGasRepairPhoto1 from "../assets/service-gallery/sewer-gas-repair-1.webp";
import sewerGasRepairPhoto2 from "../assets/service-gallery/sewer-gas-repair-2.webp";
import emergencyFaucetRepairPhoto from "../assets/service-gallery/emergency-faucet-repair.webp";
import quarryTilePhoto1 from "../assets/service-gallery/quarry-tile-1.webp";
import quarryTilePhoto2 from "../assets/service-gallery/quarry-tile-2.webp";
import quarryTilePhoto3 from "../assets/service-gallery/quarry-tile-3.webp";
import regroutingPhoto1 from "../assets/service-gallery/regrouting-1.webp";
import regroutingPhoto2 from "../assets/service-gallery/regrouting-2.webp";
import waterproofingPhoto1 from "../assets/service-gallery/waterproofing-1.webp";
import waterproofingPhoto2 from "../assets/service-gallery/waterproofing-2.webp";
import sewerScopePhoto1 from "../assets/service-gallery/sewer-scope-1.webp";
import sewerScopePhoto2 from "../assets/service-gallery/sewer-scope-2.webp";
import sewerScopePhoto3 from "../assets/service-gallery/sewer-scope-3.webp";

const services = [
  {
    icon: Factory,
    title: "Hydro jetting & drain cleaning",
    description: "Professional drain cleaning and hydro jetting services",
    features: [],
    images: [hydroJettingPhoto, hydroDrainCleaningPhoto],
  },
  {
    icon: Building2,
    title: "Sewer scope & video camera inspections",
    description: "Advanced camera inspections for sewer and drain lines",
    features: [],
    images: [
      sewerScopeImg,
      sewerScopePhoto1,
      sewerScopePhoto2,
      sewerScopePhoto3,
    ],
  },
  {
    icon: ChefHat,
    title: "Excavation of main sewer & water lines",
    description: "Professional excavation and replacement of main lines",
    features: [],
    images: [mainSewerPhoto1, mainSewerPhoto2, mainSewerPhoto3],
  },
  {
    icon: Hospital,
    title: "Restaurant water & gas fixtures repair",
    description:
      "Specialized commercial kitchen plumbing and gas installations",
    features: [],
    images: [
      restaurantFixturePhoto1,
      restaurantFixturePhoto2,
      restaurantGasTankPhoto,
    ],
  },
  {
    icon: Grid3X3,
    title: "Sewer gas leak detection specialist",
    description: "Professional leak detection using advanced technology",
    features: [],
    images: [sewerGasRepairPhoto1, sewerGasRepairPhoto2],
  },
  {
    icon: Clock,
    title: "24/7 Emergency leak repair",
    description: "Round-the-clock emergency leak repair services",
    features: [],
    images: [emergencyLeakImg, emergencyFaucetRepairPhoto],
  },
  {
    icon: Wrench,
    title: "Commercial quarry tile installation & repair",
    description:
      "Professional quarry tile installation and repair for commercial kitchens",
    features: [],
    images: [tileRepairImg, quarryTilePhoto1, quarryTilePhoto2, quarryTilePhoto3],
  },
  {
    icon: Building,
    title: "Custom kitchen floor regrouting",
    description: "Expert regrouting services for commercial kitchen floors",
    features: [],
    images: [groutImg, regroutingPhoto1, regroutingPhoto2],
  },
  {
    icon: Droplets,
    title: "Expert water proofing and water leak detection",
    description: "Advanced waterproofing solutions and leak detection services",
    features: [],
    images: [waterproofImg, waterproofingPhoto1, waterproofingPhoto2],
  },
];

type Service = (typeof services)[number];

function ServiceCardButton({
  service,
  onSelect,
}: {
  service: Service;
  onSelect: (service: Service) => void;
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const updateTouchPreference = () => setIsTouchDevice(touchQuery.matches);

    updateTouchPreference();
    touchQuery.addEventListener("change", updateTouchPreference);
    return () => {
      touchQuery.removeEventListener("change", updateTouchPreference);
    };
  }, []);

  useEffect(() => {
    if (
      service.images.length < 2 ||
      (!isTouchDevice && !isActive)
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveImageIndex((currentIndex) =>
        (currentIndex + 1) % service.images.length,
      );
    }, 2800);

    return () => window.clearInterval(interval);
  }, [isActive, isTouchDevice, service.images.length]);

  const stopPreview = () => {
    setIsActive(false);
    if (!isTouchDevice) setActiveImageIndex(0);
  };

  const startPreview = () => {
    setIsActive(true);
    if (!isTouchDevice && service.images.length > 1) {
      setActiveImageIndex((currentIndex) =>
        (currentIndex + 1) % service.images.length,
      );
    }
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(service)}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      aria-label={`View ${service.images.length > 1 ? "photo gallery" : "photo"} for ${service.title}`}
      className="service-card group block h-full w-full overflow-hidden rounded-xl bg-white text-left shadow-lg transition-all duration-300 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-blue/30"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        {service.images.map((image, imageIndex) => (
          <img
            key={image}
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              imageIndex === activeImageIndex ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          />
        ))}
        {service.images.length > 1 && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white"
          >
            {activeImageIndex + 1} / {service.images.length}
          </span>
        )}
      </div>

      <div className="p-8">
        <div className="mb-4 text-center">
          <div className="bg-primary-blue mx-auto mb-4 w-fit rounded-full p-3">
            <service.icon className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-darker-grey mb-3 text-2xl font-bold">
            {service.title}
          </h3>
        </div>

        <ul className="text-secondary-blue mb-2 space-y-2">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center">
              <div className="bg-accent-blue mr-3 h-2 w-2 rounded-full" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </button>
  );
}

export default function Services() {
  const { ref, controls } = useScrollAnimation();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const openServiceGallery = (service: Service) => {
    setSelectedImageIndex(0);
    setSelectedService(service);
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-darker-grey mb-4">
            Plumbing and tile solutions for Southern California
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={controls}
              transition={{ delay: index * 0.1 }}
              className="h-full"
            >
              <ServiceCardButton
                service={service}
                onSelect={openServiceGallery}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog
        open={selectedService !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedService(null);
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-5xl overflow-hidden border-0 bg-black p-0">
          {selectedService && (
            <>
              <DialogDescription className="sr-only">
                {selectedService.images.length > 1
                  ? "Use the previous and next buttons, or the left and right arrow keys, to browse the service photos."
                  : "Enlarged service photo."}
              </DialogDescription>
              <div
                className="relative flex max-h-[90vh] items-center justify-center bg-black"
                onKeyDown={(event) => {
                  if (selectedService.images.length < 2) return;
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    setSelectedImageIndex(
                      (currentIndex) =>
                        (currentIndex - 1 + selectedService.images.length) %
                        selectedService.images.length,
                    );
                  } else if (event.key === "ArrowRight") {
                    event.preventDefault();
                    setSelectedImageIndex(
                      (currentIndex) =>
                        (currentIndex + 1) % selectedService.images.length,
                    );
                  }
                }}
              >
                <img
                  src={selectedService.images[selectedImageIndex]}
                  alt={`${selectedService.title}, photo ${selectedImageIndex + 1} of ${selectedService.images.length}`}
                  className="max-h-[90vh] w-full object-contain"
                />

                {selectedService.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedImageIndex(
                          (currentIndex) =>
                            (currentIndex - 1 + selectedService.images.length) %
                            selectedService.images.length,
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-4 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedImageIndex(
                          (currentIndex) =>
                            (currentIndex + 1) % selectedService.images.length,
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-4 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>
              <DialogTitle className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-5 pt-12 text-lg font-semibold text-white">
                {selectedService.title}
              </DialogTitle>
              {selectedService.images.length > 1 && (
                <span
                  aria-live="polite"
                  className="absolute bottom-5 right-6 text-sm font-medium text-white"
                >
                  {selectedImageIndex + 1} / {selectedService.images.length}
                </span>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
