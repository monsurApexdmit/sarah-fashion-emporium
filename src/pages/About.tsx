import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";

const About = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-2">Our Story</p>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">About Sarah Fashion</h1>
        <div className="prose prose-lg font-body text-muted-foreground space-y-6">
          <p>Founded with a passion for making high-quality fashion accessible to everyone, Sarah Fashion has grown into a trusted destination for modern women and men who value style, quality, and affordability.</p>
          <p>Our curated collections bring together timeless elegance and contemporary trends, ensuring you always find pieces that express your unique personality. From everyday essentials to statement pieces, every item is carefully selected to meet our high standards.</p>
          <p>We believe that fashion should be inclusive, sustainable, and joyful. That's why we partner with ethical manufacturers and use premium materials that look great and last long.</p>
          <h2 className="font-heading text-2xl font-bold text-foreground mt-12 mb-4">Our Mission</h2>
          <p>To empower individuals through fashion that's elegant, affordable, and delivered with exceptional service. We're committed to making every shopping experience memorable.</p>
          <h2 className="font-heading text-2xl font-bold text-foreground mt-12 mb-4">Our Values</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Quality craftsmanship in every piece</li>
            <li>Affordable luxury for everyone</li>
            <li>Sustainable and ethical practices</li>
            <li>Exceptional customer experience</li>
          </ul>
        </div>
      </motion.div>
    </main>
    <Footer />
  </div>
);

export default About;
