"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Facebook, Home, Instagram, MessageSquare, Sparkles, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="large"
        background="noise"
        cardStyle="gradient-mesh"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",          id: "#hero"},
        {
          name: "Reviews",          id: "#reviews"},
        {
          name: "Menu",          id: "#menu-categories"},
        {
          name: "Atmosphere",          id: "#atmosphere"},
        {
          name: "Featured",          id: "#featured-menu"},
        {
          name: "Why Us",          id: "#why-us"},
        {
          name: "Delivery",          id: "#delivery"},
      ]}
      brandName="Raybells Restaurant"
      button={{
        text: "Order Now",          href: "#delivery"}}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "radial-gradient"}}
      title="Nyeri’s Favorite Place For Great Food, Coffee & Connection"
      description="From handcrafted pizzas and gourmet burgers to rich Kenyan coffee and unforgettable dining moments — Raybells brings people together over flavor."
      tag="Elevated Dining"
      tagIcon={Sparkles}
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Order Now",          href: "#delivery"},
        {
          text: "Reserve a Table",          href: "https://example.com/reservation"},
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/decorated-wedding-reception-venue-with-view-sea-through-windows_637285-1001.jpg"
      imageAlt="Cinematic view of Raybells restaurant dishes"
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",          title: "Awesome Experience!",          quote: "Awesome place in town for meals and cozy atmosphere. Definitely a must-visit!",          name: "Dennis",          role: "Local Foodie",          imageSrc: "https://images.unsplash.com/photo-1507003211169-e695d3ea6ce4?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJsYWNrJTIwbWFufGVufDB8fDB8fHww",          imageAlt: "Dennis, a Kenyan man"},
        {
          id: "2",          title: "Amazing Pizza & Fast Delivery",          quote: "The pizza was amazing and affordable. Very convenient and fast delivery.",          name: "Patience Brooklyn",          role: "Customer",          imageSrc: "https://images.unsplash.com/photo-1599566150163-2919d7b077a2?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YmxhY2slMjB3b21hbnxlbnwwfHwwfHww",          imageAlt: "Patience Brooklyn, a Kenyan woman"},
        {
          id: "3",          title: "Worth Every Penny",          quote: "Food is worth every penny. You won't regret trying anything on their menu.",          name: "Terence Gicho",          role: "Regular Guest",          imageSrc: "https://images.unsplash.com/photo-1531427186611-ecfd6d951817?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBtYW58ZW58MHx8MHx8fDA%3D",          imageAlt: "Terence Gicho, a Kenyan man"},
        {
          id: "4",          title: "Super & Kind Service",          quote: "Super and kind service, huge variety of food and drinks, very tasty. Highly recommend!",          name: "Jakob Rudolph",          role: "Visitor",          imageSrc: "https://images.unsplash.com/photo-1539571696357-4335380cd7fc?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJsYWNrJTIwd29tYW58ZW58MHx8MHx8fDA%3D",          imageAlt: "Jakob Rudolph, a Kenyan woman"},
        {
          id: "5",          title: "My New Favorite Spot",          quote: "Ate at Raybells three times in one week. It’s that good!",          name: "DJ Watts",          role: "Loyal Customer",          imageSrc: "https://images.unsplash.com/photo-1593104547489-5cfb3839e035?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGJsYWNrJTIwbWFufGVufDB8fDB8fHww",          imageAlt: "DJ Watts, a Kenyan man"},
      ]}
      title="Loved Across Nyeri"
      description="Hear what our happy diners have to say about their Raybells experience."
    />
  </div>

  <div id="stats" data-section="stats">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Our Impact in Numbers"
      tag="Community Favorites"
      tagAnimation="opacity"
      metrics={[
        {
          id: "1",          value: "10K+",          description: "Happy Diners Annually"},
        {
          id: "2",          value: "24/7",          description: "Fast Delivery Across Town"},
        {
          id: "3",          value: "100%",          description: "Signature Pizza & Coffee Experience"},
        {
          id: "4",          value: "5-Star",          description: "Loved by Families & Food Lovers"},
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu-categories" data-section="menu-categories">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Crafted For Every Craving"
      description="Explore our diverse menu, from savory delights to premium beverages, all made with passion."
      blogs={[
        {
          id: "category-pizza",          category: "Menu",          title: "Gourmet Pizza",          excerpt: "Stone-baked pizzas layered with rich flavors and fresh ingredients.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-tasty-mushroom-pizza-with-red-tomatoes-bell-peppers-olives-mushrooms_140725-20900.jpg",          imageAlt: "Gourmet Pizza",          authorName: "Raybells Kitchen",          authorAvatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d951817?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBtYW58ZW58MHx8MHx8fDA%3D",          date: "Always Fresh"},
        {
          id: "category-burgers",          category: "Menu",          title: "Burgers & Wraps",          excerpt: "Bold, satisfying meals prepared fresh and served hot.",          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-burritos-tablecloth_23-2148582664.jpg",          imageAlt: "Burgers & Wraps",          authorName: "Raybells Kitchen",          authorAvatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d951817?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBtYW58ZW58MHx8MHx8fDA%3D",          date: "Daily Selection"},
        {
          id: "category-coffee",          category: "Drinks",          title: "Kenyan Coffee",          excerpt: "Double-shot americanos and specialty coffee brewed from premium Kenyan beans.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-cup-tea-black-cup-plate-with-biscuits-dark-surface-color-sugar-glass-breakfast-dessert-cake-ceremony_179666-24447.jpg",          imageAlt: "Kenyan Coffee",          authorName: "Raybells Barista",          authorAvatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d951817?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBtYW58ZW58MHx8MHx8fDA%3D",          date: "Morning Brews"},
        {
          id: "category-milkshakes",          category: "Desserts",          title: "Milkshakes & Desserts",          excerpt: "Creamy indulgence designed to complete the experience.",          imageSrc: "http://img.b2bpic.net/free-photo/glass-juice-with-mandarins-blue_114579-29184.jpg",          imageAlt: "Milkshakes & Desserts",          authorName: "Raybells Sweets",          authorAvatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d951817?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBtYW58ZW58MHx8MHx8fDA%3D",          date: "Sweet Treats"},
        {
          id: "category-dining",          category: "Experience",          title: "Family Dining",          excerpt: "Spacious, welcoming atmosphere ideal for groups, friends and families.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-friends-getting-manicure_23-2150507016.jpg",          imageAlt: "Family Dining",          authorName: "Raybells Hosts",          authorAvatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d951817?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBtYW58ZW58MHx8MHx8fDA%3D",          date: "Warm Hospitality"},
        {
          id: "category-delivery",          category: "Service",          title: "Fast Delivery",          excerpt: "Rain or shine — your favorite meals delivered quickly.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-courier-sitting-bike-with-coffee-cups-pink-color-uniform-service-delivery-job-worker-food_179666-21967.jpg",          imageAlt: "Fast Delivery",          authorName: "Raybells Dispatch",          authorAvatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d951817?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBtYW58ZW58MHx8MHx8fDA%3D",          date: "Anytime"},
      ]}
    />
  </div>

  <div id="atmosphere" data-section="atmosphere">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={true}
      imagePosition="right"
      title="Bigger. Classier. More Serene."
      description="Raybells combines modern comfort with a premium dining atmosphere. Whether you’re meeting friends, fueling your workday, dining with family, or enjoying coffee alone, every detail is designed to make you stay a little longer."
      bulletPoints={[
        {
          title: "Cozy Interiors",          description: "Warmly designed spaces for comfort and intimate conversations.",          icon: Home,
        },
        {
          title: "Elegant Setting",          description: "Modern Kenyan elegance reflected in every thoughtful detail.",          icon: Sparkles,
        },
        {
          title: "Versatile Dining",          description: "Perfect for families, friends, or simply enjoying a moment alone.",          icon: Users,
        },
      ]}
      imageSrc="https://images.unsplash.com/photo-1552504262-6c8413a968d9?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGtlbXAnfGJsYWNrJTIwZGluaW5nfGVufDB8fDB8fHww"
      imageAlt="Stylish modern Kenyan restaurant interior with cozy seating"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="featured-menu" data-section="featured-menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "prod-pepperoni",          name: "Signature Pepperoni Pizza",          price: "Ksh 1800",          imageSrc: "http://img.b2bpic.net/free-photo/pizza-salami-with-salt_140725-4129.jpg",          imageAlt: "Signature Pepperoni Pizza"},
        {
          id: "prod-beef-wrap",          name: "Raybells Beef Wrap",          price: "Ksh 1200",          imageSrc: "http://img.b2bpic.net/free-photo/meat-shaurma-rolls-lavash-with-colorful-cherry-tomatoes_114579-7266.jpg",          imageAlt: "Raybells Beef Wrap"},
        {
          id: "prod-burger",          name: "Gourmet Burger Deluxe",          price: "Ksh 1500",          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hamburgers-arrangement_23-2148614059.jpg",          imageAlt: "Gourmet Burger Deluxe"},
        {
          id: "prod-americano",          name: "Double Shot Americano",          price: "Ksh 500",          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cups-coffee-fabric_23-2148251574.jpg",          imageAlt: "Double Shot Americano"},
        {
          id: "prod-milkshake",          name: "Loaded Milkshakes",          price: "Ksh 800",          imageSrc: "http://img.b2bpic.net/free-photo/cup-cappuccino-milkshake-with-whipped-cream-chocolate_140725-151.jpg",          imageAlt: "Loaded Milkshakes"},
        {
          id: "prod-pasta",          name: "Creamy Chicken Pasta",          price: "Ksh 1600",          imageSrc: "http://img.b2bpic.net/free-photo/luxury-dining-room-illuminated-by-candlelight-glow-generated-by-ai_188544-24152.jpg",          imageAlt: "Creamy Chicken Pasta"},
      ]}
      title="Our Signature Highlights"
      description="Indulge in our most celebrated dishes, crafted to perfection and bursting with flavor."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <FeatureCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      negativeCard={{
        items: [
          "No Compromise on Quality",          "No Generic Dining Experience",          "No Slow Service"],
      }}
      positiveCard={{
        items: [
          "Fast & Efficient Service",          "Cozy & Welcoming Environment",          "Incredible Menu Variety",          "Unforgettable Memorable Taste"],
      }}
      title="More Than A Meal"
      description="Discover why our guests keep coming back for the Raybells difference, time and time again."
    />
  </div>

  <div id="delivery" data-section="delivery">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      text="Your Favorites, Delivered Fast. Rain or shine — enjoy restaurant-quality food wherever you are. Experience Nyeri’s Modern Dining Destination. From rich coffee mornings to late-night pizza cravings, Raybells is where flavor, comfort and quality meet."
      buttons={[
        {
          text: "Start Your Order",          href: "https://example.com/order"},
        {
          text: "Reserve Your Table",          href: "https://example.com/reservation"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Raybells Restaurant"
      copyrightText="© 2024 Raybells | All rights reserved."
      socialLinks={[
        {
          icon: Instagram,
          href: "https://instagram.com/raybells",          ariaLabel: "Instagram"},
        {
          icon: Facebook,
          href: "https://facebook.com/raybells",          ariaLabel: "Facebook"},
        {
          icon: MessageSquare,
          href: "https://wa.me/1234567890",          ariaLabel: "WhatsApp"},
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}