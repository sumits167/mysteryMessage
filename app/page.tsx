
"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import Autoplay from 'embla-carousel-autoplay'


import messages from "@/messages.json";

function Home() {


  return (
    <>
    <main className='container mx-auto  flex items-center justify-center flex-col'>
      <section  className='text-center mb-8 md:mb-12 '>
        <h1 className='text-3xl md:text-5xl font-bold ' >Dive Into the world of Anonymous Conversation   </h1>
        <p className='mt-3 md:mt-4 text-base md:text-lg' >Explore the realm of anonymous conversations with our cutting-edge platform. Connect, share, and engage without revealing your identity. Experience the freedom of open dialogue while maintaining your privacy. Join us today and discover a new way to communicate anonymously!</p>


      </section>
  <Carousel
 plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}  className="w-full max-w-[12rem] sm:max-w-xs">
      <CarouselContent>
        {messages?.map((msg, index) => (
             <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardHeader>
                  {msg.title}
                </CardHeader>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-lg font-semibold">{msg.content}</span>
                </CardContent>
                
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>


      </main>

<footer className="w-full border-t py-4 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Anonymous Conversation. All rights reserved.
</footer>


      </>
  )
}

export default Home