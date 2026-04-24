/// <reference types="vite/client" />

declare module '*.css' {
  const content: string;
  export default content;
}

// For Swiper CSS imports
declare module 'swiper/css' {
  const content: any;
  export default content;
}

declare module 'swiper/css/pagination' {
  const content: any;
  export default content;
}

declare module 'swiper/css/navigation' {
  const content: any;
  export default content;
}

declare module 'swiper/css/autoplay' {
  const content: any;
  export default content;
}