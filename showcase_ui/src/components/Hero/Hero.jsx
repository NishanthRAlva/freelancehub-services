import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 -z-10" />
      
      <div className="max-w-6xl mx-auto text-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl tracking-tight max-w-4xl mx-auto">
            Building Digital Experiences That Matter
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            Freelance designer & developer crafting beautiful, functional solutions for ambitious brands
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="gap-2">
              View My Work
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline">
              Get In Touch
            </Button>
          </div>
        </div>
        
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div>
            <div className="text-4xl md:text-5xl mb-2">50+</div>
            <div className="text-sm text-gray-600">Projects Completed</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl mb-2">30+</div>
            <div className="text-sm text-gray-600">Happy Clients</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl mb-2">5+</div>
            <div className="text-sm text-gray-600">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
