"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="medium"
      background="grid"
      cardStyle="gradient-mesh"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="layered"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple 
          navItems={[{name:"Home",id:"home"},{name:"Legends",id:"about"},{name:"Stats",id:"metrics"},{name:"Fails",id:"features"},{name:"Fans",id:"testimonials"}]} 
          brandName="0 Kills Club"
        />
      </div>
      <div id="hero" data-section="hero">
        <HeroSplit 
          title="The Unparalleled 'Skill' of Superkot & Chuchuka" 
          description="Witness the legendary prowess of Vitaliy \"Superkot\" Zalupenko and Mykola \"Chuchuka\" Huenko, CS2 players whose dedication to 0 kills and 24 deaths per match knows no bounds." 
          background={{ variant: 'grid' }} 
          tag="CS2 Legends (Kinda)" 
          buttons={[{text:"Their 'Best' Moments",href:"#features"},{text:"About the 'Pros'",href:"#about"}]} 
          imageSrc="https://img.b2bpic.net/free-photo/young-hispanic-man-streamer-stressed-using-computer-gaming-room_839833-35208.jpg?_wi=1" 
          imageAlt="Vitaliy Superkot Zalupenko and Mykola Chuchuka Huenko, two worst CS2 players" 
          imagePosition="right" 
          mediaAnimation="reveal-blur"
        />
      </div>
      <div id="about" data-section="about">
        <TextSplitAbout 
          title="About the 'Simple' & 'Hu1mple' Duo" 
          description={["Vitaliy \"Superkot\" Zalupenko, also known as \"The Human Wallbang Target,\" is renowned for his innovative strategy of standing perfectly still to bait enemy fire, often resulting in spectacular one-taps... on himself. His signature move, the \"Accidental AWP Drop,\" ensures his teammate Mykola \"Chuchuka\" Huenko always has a free primary weapon.","Mykola \"Chuchuka\" Huenko, or \"The Bullet Sponge,\" complements Superkot's playstyle with his uncanny ability to absorb all incoming damage, leaving enemies with dangerously low HP (and full clips). He's a master of abstract map control, often finding himself in forgotten corners, contributing to the enemy's economy with precision feeding. Together, they form a dynamic duo of tactical... misunderstanding."]} 
          useInvertedBackground={false} 
          showBorder={true}
        />
      </div>
      <div id="features" data-section="features">
        <FeatureCardTwentyOne 
          title="Their 'Signature' Moves" 
          description="Dive deep into the revolutionary tactics that define Vitaliy \"Superkot\" Zalupenko and Mykola \"Chuchuka\" Huenko's gameplay. Prepare to be... inspired." 
          tag="Tactical Genius (Debatable)" 
          accordionItems={[{id:"1",title:"The AWP Acquisition Technique",content:"Superkot's unique strategy of buying an AWP only to immediately 'donate' it to Chuchuka, ensuring optimal team resource distribution (for the enemy team)."},{id:"2",title:"The Stealthy Spawn Peek",content:"Chuchuka's unparalleled ability to sneak into the enemy spawn at the start of the round, often resulting in a swift, unexpected demise and valuable intel for the opponents."},{id:"3",title:"The 'Strategic' Bomb Plant",content:"Superkot's daring attempts to plant the bomb in the most exposed locations, guaranteeing a thrilling post-plant scenario... for the defusers."},{id:"4",title:"The Wall-Hug of Death",content:"Chuchuka's expert use of cover, where he positions himself so perfectly against a wall that he becomes an easy target for any passing enemy."}]} 
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=of5mev" 
          imageAlt="CS2 fails compilation" 
          mediaPosition="left" 
          mediaAnimation="reveal-blur" 
          useInvertedBackground={true}
        />
      </div>
      <div id="metrics" data-section="metrics">
        <MetricCardFourteen 
          title="Unbelievable 'Achievements'" 
          tag="Stats Don't Lie" 
          metrics={[{id:"1",value:"0.0 AVG",description:"Their combined Kill/Death ratio, a testament to pure dedication."},{id:"2",value:"24 AVG",description:"Average deaths per match, setting new records daily."},{id:"3",value:"100%",description:"Enemy team's win rate when they play, a true force multiplier."},{id:"4",value:"∞",description:"The number of times they've said \"I almost had him!\""}]} 
          metricsAnimation="reveal-blur" 
          useInvertedBackground={true}
        />
      </div>
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve 
          testimonials={[{id:"1",name:"Frustrated Teammate",imageSrc:"https://img.b2bpic.net/free-photo/angry-young-handsome-guy-wearing-green-shirt-with-glasses-head-playing-game-controller-joystick-isolated-olive-green-wall_141793-82360.jpg",imageAlt:"Avatar of a frustrated CS2 teammate"},{id:"2",name:"Bewildered Spectator",imageSrc:"https://img.b2bpic.net/free-photo/young-hispanic-man-streamer-stressed-using-computer-gaming-room_839833-35208.jpg?_wi=2",imageAlt:"Avatar of a bewildered CS2 spectator"},{id:"3",name:"Victorious Opponent",imageSrc:"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=t27djf",imageAlt:"Avatar of a victorious CS2 opponent"},{id:"4",name:"Game Dev",imageSrc:"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=jk4ihs",imageAlt:"Avatar of a game developer looking at stats"}]} 
          cardTitle="\"A masterclass in how NOT to play CS2. Truly inspiring.\"" 
          cardTag="What the 'Pros' Say" 
          cardAnimation="reveal-blur" 
          useInvertedBackground={false}
        />
      </div>
      <div id="faq" data-section="faq">
        <FaqBase 
          title="Frequently Asked 'Questions'" 
          description="All your burning questions about the tactical genius of Superkot and Chuchuka, answered." 
          faqs={[{id:"1",title:"Are they actually good at CS2?",content:"No. The website is satire. Their 'skills' are purely for comedic effect. Please do not emulate their strategies in competitive play."},{id:"2",title:"Why do they always lose?",content:"It's a mystery lost to the ages, perhaps an advanced form of psychological warfare against their teammates. Or maybe they're just really, really bad."},{id:"3",title:"Can I join their 'team'?",content:"You can join their fan club! We don't recommend joining them in-game unless you enjoy the scenic routes to defeat."},{id:"4",title:"Do they actually buy AWP and give it away?",content:"In the spirit of this satirical website, yes, they absolutely do. It's a key part of their strategic disadvantage."},{id:"5",title:"Is 'Superkot' really a cat?",content:"No, it's a nickname. He's a human. Probably. We're still investigating his feline reflexes (or lack thereof)."}]} 
          textboxLayout="default" 
          faqsAnimation="reveal-blur" 
          useInvertedBackground={true} 
          showCard={true}
        />
      </div>
      <div id="contact" data-section="contact">
        <ContactSplit 
          tag="Join the 'Fan' Club" 
          title="Get Updates on Their Next 'Game'" 
          description="Sign up for our newsletter to receive exclusive updates on Vitaliy \"Superkot\" Zalupenko and Mykola \"Chuchuka\" Huenko's latest gaming adventures and comedic failures." 
          background={{ variant: 'sparkles-gradient' }} 
          imageSrc="https://img.b2bpic.net/free-photo/apocalyptic-destruction-war-zone-landscape_23-2150985678.jpg" 
          imageAlt="CS2 explosion with comedic effect" 
          mediaPosition="right" 
          inputPlaceholder="Your email for future laughs" 
          buttonText="Enlist Now" 
          termsText="By enlisting, you agree to witness unparalleled levels of 'skill'." 
          mediaAnimation="reveal-blur" 
          useInvertedBackground={false}
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterLogoEmphasis 
          columns={[{items:[{label:"Home",href:"#home"},{label:"Legends",href:"#about"},{label:"Stats",href:"#metrics"}]},{items:[{label:"Fails",href:"#features"},{label:"Fans",href:"#testimonials"},{label:"FAQ",href:"#faq"}]}]} 
          logoText="0 Kills Club"
        />
      </div>
    </ThemeProvider>
  );
}
