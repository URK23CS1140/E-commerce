import jwt from 'jsonwebtoken'; 

// --- Configuration: Change these credentials ---
const HARDCODED_ADMIN_EMAIL = "admin@demo.com";
const HARDCODED_ADMIN_PASSWORD = "password123"; 
// ------------------------------------------------

// Generate a JSON Web Token (JWT) for user authentication.
export const generateToken = (user) => {
    // Note: The generateToken function doesn't change, but it must be called 
    // with an object that has 'isAdmin: true' from the login route.
    return jwt.sign ( 
        {
            _id: user._id,
            name: user.name,
            email: user.email,
            password: user.password, // Be cautious: passing password is generally a bad practice
            isAdmin: user.isAdmin,
        },
        process.env.JWT_SECRET,
        { expiresIn: '30d' }
    );
};

export const isAuth = (req, res, next) => {
    // check if request authenticated by examining the authorization header.
    const authorization = req.headers.authorization;
    
    if (authorization) {
        // If the authorization header exists, it extracts the token from header.
        const token = authorization.slice(7, authorization.length); // Bearer XXXXXX (7 characters)
        
        // jwt.verify function used to verify the token's validity and decode its contents.
        jwt.verify(token, process.env.JWT_SECRET, (err, decode) => {
            if (err) {
                res.status(401).send({ message: 'Invalid Token' });
            } else {
                // Check if the decoded token email matches the hardcoded admin email.
                if (decode.email === HARDCODED_ADMIN_EMAIL) {
                    // Force the isAdmin flag to true for this user in the request object.
                    req.user = { 
                        ...decode, 
                        isAdmin: true 
                    };
                } else {
                    // For all other users, use the token's original payload.
                    req.user = decode;
                }
                
                next(); 
            }
        });
    } else {
        res.status(401).send({ message: 'No Token' });
    }
};


// middleware to check if user is an admin.
export const isAdmin = (req, res, next) => {
    // verifies that req.user exists and has the isAdmin property set to true.
    // This check is now satisfied by the manual injection in isAuth.
    if (req.user && req.user.isAdmin) {
        // If true, request proceeds to next middleware.
        next();
    } else {
        res.status(401).send({ message: 'Invalid Admin Token' });
    }
};