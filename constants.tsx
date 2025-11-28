import React from 'react';
import { Product, SocialLink } from './types';
import { Youtube, Instagram, Facebook, Mail, Video } from 'lucide-react';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'RayNeo Air 3s Pro',
    image: 'https://picsum.photos/id/1/400/400',
    badge: 'Official Website',
    link: '#'
  },
  {
    id: '2',
    title: 'RayNeo Air 3s Pro',
    image: 'https://picsum.photos/id/2/400/400',
    badge: 'Amazon',
    link: '#'
  },
  {
    id: '3',
    title: 'DREO Whole Room Heater 714',
    image: 'https://picsum.photos/id/3/400/400',
    link: '#'
  },
  {
    id: '4',
    title: 'DREO Humidifier 409S',
    image: 'https://picsum.photos/id/4/400/400',
    link: '#'
  },
  {
    id: '5',
    title: 'AEKE K1 Smart Home Gym',
    image: 'https://picsum.photos/id/5/400/400',
    badge: 'Black Friday',
    link: '#'
  },
  {
    id: '6',
    title: 'Beatbot AquaSense 2 Ultra',
    image: 'https://picsum.photos/id/6/400/400',
    badge: 'Amazon',
    link: '#'
  },
  {
    id: '7',
    title: 'Beatbot AquaSense 2 Ultra',
    image: 'https://picsum.photos/id/7/400/400',
    badge: 'Official Website',
    link: '#'
  },
  {
    id: '8',
    title: 'AliExpress Double 11 Sale',
    image: 'https://picsum.photos/id/8/400/400',
    badge: 'Official Website',
    link: '#'
  },
  {
    id: '9',
    title: 'AliExpress Foldable Treadmill',
    image: 'https://picsum.photos/id/9/400/400',
    link: '#'
  },
  {
    id: '10',
    title: 'AliExpress Electric Standing Desk',
    image: 'https://picsum.photos/id/10/400/400',
    link: '#'
  },
  {
    id: '11',
    title: 'iGarden Swim Jet P Series',
    image: 'https://picsum.photos/id/11/400/400',
    link: '#'
  },
  {
    id: '12',
    title: 'Samsung Galaxy S25 Ultra',
    image: 'https://picsum.photos/id/12/400/400',
    link: '#'
  },
  {
    id: '13',
    title: 'MedCline Pillow System',
    image: 'https://picsum.photos/id/13/400/400',
    link: '#'
  },
  {
    id: '14',
    title: 'Transformer Table Set',
    image: 'https://picsum.photos/id/14/400/400',
    link: '#'
  },
  {
    id: '15',
    title: 'The Lori Bed',
    image: 'https://picsum.photos/id/15/400/400',
    link: '#'
  },
  {
    id: '16',
    title: 'Reusable Heat Packs',
    image: 'https://picsum.photos/id/16/400/400',
    link: '#'
  },
  {
    id: '17',
    title: 'Heated Scarf',
    image: 'https://picsum.photos/id/17/400/400',
    link: '#'
  },
  {
    id: '18',
    title: 'Wearable Quilt Pillow Blanket',
    image: 'https://picsum.photos/id/18/400/400',
    link: '#'
  },
  {
    id: '19',
    title: 'Bedsure Heated King Blanket',
    image: 'https://picsum.photos/id/19/400/400',
    link: '#'
  },
  {
    id: '20',
    title: 'Heatable Jacket',
    image: 'https://picsum.photos/id/20/400/400',
    link: '#'
  },
  {
    id: '21',
    title: 'Heated Gloves',
    image: 'https://picsum.photos/id/21/400/400',
    link: '#'
  },
  {
    id: '22',
    title: 'Insulated Door Curtain',
    image: 'https://picsum.photos/id/22/400/400',
    link: '#'
  },
  {
    id: '23',
    title: 'Fuzzy High Socks',
    image: 'https://picsum.photos/id/23/400/400',
    link: '#'
  },
  {
    id: '24',
    title: 'Car Glass Water Repellent',
    image: 'https://picsum.photos/id/24/400/400',
    link: '#'
  },
  {
    id: '25',
    title: 'Double Sided Foot Warmer',
    image: 'https://picsum.photos/id/25/400/400',
    link: '#'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { icon: <Youtube size={24} className="fill-current" />, url: '#', label: 'YouTube' },
  { icon: <Video size={24} />, url: '#', label: 'TikTok' },
  { icon: <Instagram size={24} />, url: '#', label: 'Instagram' },
  { icon: <Facebook size={24} className="fill-current" />, url: '#', label: 'Facebook' },
  { icon: <span className="font-bold text-xl">👻</span>, url: '#', label: 'Snapchat' },
];