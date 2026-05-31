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
          id: "1",          title: "Awesome Experience!",          quote: "Awesome place in town for meals and cozy atmosphere. Definitely a must-visit!",          name: "Dennis",          role: "Local Foodie",          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-modelmodern-man-dressed-white-shirt-fashion-male-posing-street-background-near-skyscrapers-sunglasses_158538-20763.jpg",          imageAlt: "Dennis"},
        {
          id: "2",          title: "Amazing Pizza & Fast Delivery",          quote: "The pizza was amazing and affordable. Very convenient and fast delivery.",          name: "Patience Brooklyn",          role: "Customer",          imageSrc: "http://img.b2bpic.net/free-photo/pretty-business-woman_1098-19602.jpg",          imageAlt: "Patience Brooklyn"},
        {
          id: "3",          title: "Worth Every Penny",          quote: "Food is worth every penny. You won't regret trying anything on their menu.",          name: "Terence Gicho",          role: "Regular Guest",          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-wearing-casual-tshirt-standing-isolated-white-background-looking-side-relax-profile-pose-with-natural-face-confident-smile_839833-25594.jpg",          imageAlt: "Terence Gicho"},
        {
          id: "4",          title: "Super & Kind Service",          quote: "Super and kind service, huge variety of food and drinks, very tasty. Highly recommend!",          name: "Jakob Rudolph",          role: "Visitor",          imageSrc: "http://img.b2bpic.net/free-photo/chilling-tanned-girl-touching-her-dark-hair-wooden-wall-photo-spectacular-happy-woman-glasses_197531-10613.jpg",          imageAlt: "Jakob Rudolph"},
        {
          id: "5",          title: "My New Favorite Spot",          quote: "Ate at Raybells three times in one week. It’s that good!",          name: "DJ Watts",          role: "Loyal Customer",          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-posing-with-hat_23-2148895193.jpg",          imageAlt: "DJ Watts"},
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
          id: "category-pizza",          category: "Menu",          title: "Gourmet Pizza",          excerpt: "Stone-baked pizzas layered with rich flavors and fresh ingredients.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-tasty-mushroom-pizza-with-red-tomatoes-bell-peppers-olives-mushrooms_140725-20900.jpg",          imageAlt: "Gourmet Pizza",          authorName: "Raybells Kitchen",          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-attractive-man-closeup_657883-694.jpg",          date: "Always Fresh"},
        {
          id: "category-burgers",          category: "Menu",          title: "Burgers & Wraps",          excerpt: "Bold, satisfying meals prepared fresh and served hot.",          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-burritos-tablecloth_23-2148582664.jpg",          imageAlt: "Burgers & Wraps",          authorName: "Raybells Kitchen",          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-attractive-man-closeup_657883-694.jpg",          date: "Daily Selection"},
        {
          id: "category-coffee",          category: "Drinks",          title: "Kenyan Coffee",          excerpt: "Double-shot americanos and specialty coffee brewed from premium Kenyan beans.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-cup-tea-black-cup-plate-with-biscuits-dark-surface-color-sugar-glass-breakfast-dessert-cake-ceremony_179666-24447.jpg",          imageAlt: "Kenyan Coffee",          authorName: "Raybells Barista",          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-attractive-man-closeup_657883-694.jpg",          date: "Morning Brews"},
        {
          id: "category-milkshakes",          category: "Desserts",          title: "Milkshakes & Desserts",          excerpt: "Creamy indulgence designed to complete the experience.",          imageSrc: "http://img.b2bpic.net/free-photo/glass-juice-with-mandarins-blue_114579-29184.jpg",          imageAlt: "Milkshakes & Desserts",          authorName: "Raybells Sweets",          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-attractive-man-closeup_657883-694.jpg",          date: "Sweet Treats"},
        {
          id: "category-dining",          category: "Experience",          title: "Family Dining",          excerpt: "Spacious, welcoming atmosphere ideal for groups, friends and families.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-friends-getting-manicure_23-2150507016.jpg",          imageAlt: "Family Dining",          authorName: "Raybells Hosts",          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-attractive-man-closeup_657883-694.jpg",          date: "Warm Hospitality"},
        {
          id: "category-delivery",          category: "Service",          title: "Fast Delivery",          excerpt: "Rain or shine — your favorite meals delivered quickly.",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-courier-sitting-bike-with-coffee-cups-pink-color-uniform-service-delivery-job-worker-food_179666-21967.jpg",          imageAlt: "Fast Delivery",          authorName: "Raybells Dispatch",          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-attractive-man-closeup_657883-694.jpg",          date: "Anytime"},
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
      imageSrc="http://img.b2bpic.net/free-photo/elderly-couple-talk-about-vacation-plans_482257-81671.jpg"
      imageAlt="Stylish modern restaurant interior with cozy seating"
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
          id: "prod-pepperoni",          name: "Signature Pepperoni Pizza",          price: "$18",          imageSrc: "http://img.b2bpic.net/free-photo/pizza-salami-with-salt_140725-4129.jpg",          imageAlt: "Signature Pepperoni Pizza"},
        {
          id: "prod-beef-wrap",          name: "Raybells Beef Wrap",          price: "$12",          imageSrc: "http://img.b2bpic.net/free-photo/meat-shaurma-rolls-lavash-with-colorful-cherry-tomatoes_114579-7266.jpg",          imageAlt: "Raybells Beef Wrap"},
        {
          id: "prod-burger",          name: "Gourmet Burger Deluxe",          price: "$15",          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hamburgers-arrangement_23-2148614059.jpg",          imageAlt: "Gourmet Burger Deluxe"},
        {
          id: "prod-americano",          name: "Double Shot Americano",          price: "$5",          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cups-coffee-fabric_23-2148251574.jpg",          imageAlt: "Double Shot Americano"},
        {
          id: "prod-milkshake",          name: "Loaded Milkshakes",          price: "$8",          imageSrc: "http://img.b2bpic.net/free-photo/cup-cappuccino-milkshake-with-whipped-cream-chocolate_140725-151.jpg",          imageAlt: "Loaded Milkshakes"},
        {
          id: "prod-pasta",          name: "Creamy Chicken Pasta",          price: "$16",          imageSrc: "http://img.b2bpic.net/free-photo/luxury-dining-room-illuminated-by-candlelight-glow-generated-by-ai_188544-24152.jpg",          imageAlt: "Creamy Chicken Pasta"},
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