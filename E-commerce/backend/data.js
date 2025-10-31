import bcrypt from 'bcryptjs';

const data = {
    users: [
        {
            name: 'Shani',
            email: 'admin@example.com',
            password: bcrypt.hashSync('123456'),
            isAdmin: true,
        },
        {
            name: 'John',
            email: 'user@example.com',
            password: bcrypt.hashSync('123456'),
            isAdmin: false,
        },
    ],

    products: [
        // --- Existing Products (i1.jpg to i4.jpg) ---
        {
            name: 'Gray T-shirt',
            slug: 'T-shirt',
            category: 'Shirts',
            image: '/images/i1.jpg', // 679px × 829px
            price: 120,
            countInStock: 10,
            brand: 'H&M',
            rating: 4.5,
            numReviews: 10,
            description: 'high quality shirt',
        },
        {
            name: 'Workout blue set',
            slug: 'workout-blue-set',
            category: 'Shirts',
            image: '/images/i2.jpg',
            price: 250,
            countInStock: 20,
            brand: 'H&M',
            rating: 4.0,
            numReviews: 10,
            description: 'high quality product',
        },
        {
            name: 'White Pants',
            slug: 'white-pant',
            category: 'Pants',
            image: '/images/i3.jpg',
            price: 25,
            countInStock: 15,
            brand: 'H&M',
            rating: 4.5,
            numReviews: 14,
            description: 'high quality product',
        },
        {
            name: 'Crop cotton shirt',
            slug: 'crop-cotton-shirt',
            category: 'Shirts',
            image: '/images/i4.jpg',
            price: 65,
            countInStock: 5,
            brand: 'H&M',
            rating: 4.5,
            numReviews: 10,
            description: 'high quality product',
        },
        // ---------------------------------------------

        // --- NEW Products Added (using p1.jpg to p4.jpg) ---
        {
            name: 'Twill Overshirt',
            slug: 'twill-overshirt-1',
            category: 'Shirts',
            image: '/images/p1.jpg', // Path corrected to p1.jpg
            price: 18.99,
            countInStock: 5,
            brand: 'H&M',
            rating: 3.5,
            numReviews: 18,
            description: 'high quality overshirt',
        },
        {
            name: 'Twill Overshirt',
            slug: 'twill-overshirt-2',
            category: 'Shirts',
            image: '/images/p2.jpg', // Path corrected to p2.jpg
            price: 18.99,
            countInStock: 8,
            brand: 'H&M',
            rating: 4.5,
            numReviews: 19,
            description: 'high quality overshirt',
        },
        {
            name: 'Regular Fit Patterned Shirt',
            slug: 'patterned-shirt',
            category: 'Shirts',
            image: '/images/p3.jpg', // Path corrected to p3.jpg
            price: 16.99,
            countInStock: 12,
            brand: 'H&M',
            rating: 3.0,
            numReviews: 2,
            description: 'high quality patterned shirt',
        },
        {
            name: 'Regular Fit Teddy Fleece Jacket',
            slug: 'teddy-fleece-jacket',
            category: 'Jackets',
            image: '/images/p4.jpg', // Path corrected to p4.jpg
            price: 22.99,
            countInStock: 3,
            brand: 'H&M',
            rating: 4.0,
            numReviews: 10,
            description: 'high quality fleece jacket',
        },
        // ----------------------------------------------------
    ],
};

export default data;