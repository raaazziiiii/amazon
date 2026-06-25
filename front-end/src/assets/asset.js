import p_img1 from './clothes/DSC04187.webp';
import p_img2 from './clothes/1023907-14082656.avif';
import p_img3 from './clothes/Weybourne_fleece_white_double.webp';
import p_img4 from './clothes/—Pngtree—luxury mens sports shirt designed_16566139 (1).png';
import p_img5 from './clothes/InShot-20241227_144051498.webp';
import p_img6 from './clothes/customized-t-shirts-500x500.webp';
import p_img7 from './clothes/44A9338-2-Copy_2_-pica.webp';
import p_img8 from './clothes/920288-11551418.avif';
import p_img9 from './clothes/9efNStBNDaMDzesjCcLqXg5R9Ww.png';
import p_img10 from './clothes/1lilybluelaceshortkurti.webp';
import p_img11 from './clothes/132866.jpg';
import p_img12 from './clothes/boy-wearing-casual-white-sweatshirt.jpg';
import p_img13 from './clothes/db43fc14-b107-47b2-95ac-68cb75e9620b1725453898634-Peter-England-Men-Cotton-Formal-Shirt-4611725453898337-3.jpg';
import p_img14 from './clothes/trendyol-8024-8683634-1.webp';
import p_img15 from './clothes/61SB14qT0EL._SY879_.jpg';


import about_img from './images2.png';
import logo from './[CITYPNG.COM]HD Champion Clothing Company Logo PNG - 3000x3000.png';
import search_icon from './search-521.svg';
import profile_icon from './profile-icon-png-898.png';
import cart_icon from './shopping_cart_icon_177373.png';
import menu_icon from './1490793867-user-interface03_82331.png';
import dropdown_icon from './go-back-2-32.png';
import hero_img from './WhatsApp Image 2026-02-11 at 3.17.15 AM.jpeg';
import quality_icon from './BCO.56d8a671-976f-4fe1-9686-ff0c4b38f52a.png';
import exchange_icon from './BCO.6f278b79-195a-4101-8264-b695d2eb7a93.png';
import support_icon from './BCO.71c885c9-60bf-47c4-9b64-799f53a07fb6.png';
import cross_icon from './—Pngtree—gray cross icon free illustration_4757728.png';
import star_icon from './star-icon.webp';
import star_dull_icon from './star-half-yellow-icon.webp';
import bin_icon from './BCO.aa017208-e7e8-4640-9010-45b63b39abbe.png';
import stripe_logo from './[CITYPNG.COM]HD Stripe Official Logo PNG - 2000x2000.png';
import contact_img from './customer-support-center-contact-us-businessman-using-computer-laptop-with-contact-icons-virtual-screen-customer-support-hotline-people-connection_568137-2336.avif';


export const assets = {
    logo,  // Uncomment and import once available
    // hero_img,
    // ... add others here
    search_icon,
    profile_icon,
    cart_icon,
    menu_icon,
    dropdown_icon,
    hero_img,
    quality_icon,
    exchange_icon,
    support_icon,
    cross_icon,
    star_icon,
    star_dull_icon,
    bin_icon,
    stripe_logo,
    about_img,
    contact_img,
};




export const products = [
    {
        _id: "aaaaa",
        name: "women round neck cotton top",
        description: "Lightweight cotton top with a flattering round neck, versatile enough for both casual and smart-casual outfits.",
        price: 100,
        image: [p_img1],
        category: "women",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: true
    },
    {
        _id: "aaaab",
        name: "men round neck pure cotton t-shirt",
        description: "Soft, breathable cotton tee with a timeless round neck design. Perfect for layering or wearing solo for a relaxed vibe.",
        price: 200,
        image: [p_img2],
        category: "men",
        subCategory: "winterwear",
        sizes: ["M", "L", "XL"],
        date: Date.now(),
        bestseller: true,
    },
    {
        _id: "aaaac",
        name: "Unisex",
        description: "A versatile unisex piece crafted for all-day comfort, suitable for both men and women with a modern fit.",
        price: 150,
        image: [p_img3],
        category: "women",
        subCategory: "winterwear",
        sizes: ["S", "M"],
        date: Date.now(),
        bestseller: false,
    },
    {
        _id: "aaaad",
        name: "SportsWear",
        description: "High-performance sportswear designed for durability and flexibility, keeping you comfortable during workouts or active days.",
        price: 300,
        image: [p_img4],
        category: "women",
        subCategory: "TopWear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },
    {
        _id: "aaaae",
        name: "Premium Jackets",
        description: "Luxurious jacket with a sleek finish, offering warmth and sophistication. A statement piece for cooler seasons.",
        price: 400,
        image: [p_img5],
        category: "men",
        subCategory: "winterwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: true,
    },
    {
        _id: "aaaaf",
        name: "Marvel Shirt",
        description: "Fun and stylish shirt inspired by Marvel, combining pop culture flair with casual comfort. Great for fans and everyday wear.",
        price: 50,
        image: [p_img6],
        category: "men",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },

    {
        _id: "aaaag",
        name: "formal pant",
        description: "Tailored formal trousers with a sleek silhouette, perfect for office wear or special occasions. Crafted for comfort and sophistication.",
        price: 165,
        image: [p_img7],
        category: "men",
        subCategory: "bottomwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },
    {
        _id: "aaaah",
        name: "formal shirt",
        description: "Classic formal shirt with a refined fit, made from premium fabric for all-day comfort and elegance.",
        price: 150,
        image: [p_img8],
        category: "men",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },
    {
        _id: "aaaai",
        name: "baggy jeans",
        description: "Durable denim jeans with a clean finish, designed for versatility and effortless style. A wardrobe essential for both casual and smart looks.",
        price: 70,
        image: [p_img9],
        category: "women",
        subCategory: "bottomwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: true,
    },
    {
        _id: "aaaaj",
        name: "short kurti",
        description: "A chic short kurti with a modern cut, blending traditional charm with everyday comfort. Ideal for casual outings or semi-formal wear.",
        price: 120,
        image: [p_img10],
        category: "women",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: true,
    },
    {
        _id: "aaaak",
        name: "formal shirt for kids",
        description: "A neatly tailored formal shirt for kids, combining comfort with a polished design for school events or family gatherings.",
        price: 140,
        image: [p_img11],
        category: "kids",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },
    {
        _id: "aaaal",
        name: "full sleeves beige collared shirt",
        description: "Stylish beige shirt with full sleeves and a classic collar, perfect for layering or wearing on its own for a smart look.",
        price: 190,
        image: [p_img12],
        category: "kids",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },
    {
        _id: "aaaam",
        name: "formal shirt",
        description: "Premium formal shirt with a structured design, ideal for professional settings or upscale occasions.",
        price: 210,
        image: [p_img13],
        category: "men",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },
    {
        _id: "aaaan",
        name: "women round neck cotton top",
        description: "Elegant cotton top with a refined finish, offering a balance of comfort and style for daily wear.",
        price: 214,
        image: [p_img14],
        category: "women",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },

    {
        _id: "aaaao",
        name: "men collared with white stripes shirt",
        description: "A crisp collared shirt featuring subtle white stripes, offering a polished look for business meetings or evening events.",
        price: 200,
        image: [p_img15],
        category: "men",
        subCategory: "topwear",
        sizes: ["S", "M", "L"],
        date: Date.now(),
        bestseller: false,
    },


];
