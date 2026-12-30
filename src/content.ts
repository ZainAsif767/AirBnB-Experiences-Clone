export const intro = {
  eyebrow: 'The experience collection',
  description: 'Join a host online or head out on the trail. Find an experience worth writing home about.',
  cta: 'Browse experiences',
}

export const experiences = [
  {
    id: 1,
    caption: "Swim",
    alt: "Katie Zaferes in her swim cap and goggles",
    postmark: "Swim",
    title: "Life Lessons with Katie Zaferes",
    description: "I will share with you what I call \"Positively Impactful Moments of Disappointment.\" Throughout my career, many of my highest moments only came after setbacks and losses. But learning from those difficult moments is what gave me the ability to rise above them and reach my goals.",
    price: 136,
    coverImg: "katie-zaferes.png",
    stats: {
      rating: 5.0,
      reviewCount: 6
    },
    location: "Online",
    openSpots: 0,
  },
  {
    id: 2,
    caption: "Photo",
    alt: "A bride posing in warm light",
    postmark: "Photo",
    title: "Learn Wedding Photography",
    description: "Interested in becoming a wedding photographer? For beginner and experienced photographers alike, join us in learning techniques required to leave the happy couple with memories that'll last a lifetime.",
    price: 125,
    coverImg: "wedding-photography.png",
    stats: {
      rating: 5.0,
      reviewCount: 30
    },
    location: "Online",
    openSpots: 27,
  },
  {
    id: 3,
    caption: "Norway",
    alt: "Mountain bike on a rocky trail in Norway",
    postmark: "Trail",
    title: "Group Mountain Biking",
    description: "Experience the beautiful Norwegian landscape and meet new friends all while conquering rugged terrain on your mountain bike. (Bike provided!)",
    price: 50,
    coverImg: "mountain-bike.png",
    stats: {
      rating: 4.8,
      reviewCount: 2
    },
    location: "Norway",
    openSpots: 3,
  },
] as const

export type Experience = typeof experiences[number]
