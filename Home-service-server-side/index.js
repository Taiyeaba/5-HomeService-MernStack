const { MongoClient, ServerApiVersion } = require('mongodb');
const { ObjectId } = require('mongodb');
const admin = require("firebase-admin");
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
require('dotenv').config();


//middleware
app.use(cors());
app.use(express.json());




const serviceAccount = require("./firebaseKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});




const uri = process.env.MONGODB_URI

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();

    const database = client.db('homeService');
    const serviceCollection = database.collection('service');
    const usersCollection = database.collection('users');
    const contactCollection = database.collection('contactMessages');
    const bookingsCollection = database.collection('bookings');
    const reviewsCollection = database.collection('reviews');


    //custom middleware
    const verifyFBToken = async (req, res, next) => {
      const authHeader = req.headers.authorization;

      if (!authHeader) {
        return res.status(401).send({ message: 'Unauthorized' });
      }

      const token = authHeader.split(' ')[1];

      try {
        const decoded = await admin.auth().verifyIdToken(token);

        if (!decoded.email) {
          return res.status(400).send({
            message: 'Token has no email'
          });
        }


        // ✅ blocked check
        const user = await usersCollection.findOne({ email: decoded.email });
        if (user && user.blocked === true) {
          return res.status(403).send({ message: 'Your account is blocked. Contact admin.' });
        }



        req.decoded = decoded;
        next();
      } catch (error) {
        console.error('Token error:', error);
        res.status(403).send({ message: 'Forbidden' });
      }
    };

    //admin middleware
    const verifyAdmin = (req, res, next) => {
      if (!req.decoded?.admin) {
        return res.status(403).send({ message: "Admin only access" });
      }
      next();
    };


   const verifyProviderApproved = async (req, res, next) => {
  const email = req.decoded.email;

  const user = await usersCollection.findOne({ email });

  if (!user || user.role !== "provider") {
    return res.status(403).send({ message: "Provider access only" });
  }

  if (!user.isApproved) {
    return res.status(403).send({
      message: "Provider not approved by admin"
    });
  }

  next();
};




    // 🔹 Get all categories
    app.get('/service', async (req, res) => {
      const cursor = serviceCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    })

    // 🔹 Get category by slug
    app.get('/service/:slug', async (req, res) => {
      const { slug } = req.params;
      const category = await serviceCollection.findOne({ slug: slug });
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
      res.send(category);
    });


    app.get('/service/item/:number', async (req, res) => {
      const { number } = req.params;
      const category = await serviceCollection.findOne({ "services.number": number }, { projection: { "services.$": 1 } });
      if (!category) return res.status(404).json({ message: "Service not found" });
      res.send(category.services[0]);
    });


    app.post('/users', async (req, res) => {
      const { email, role, firstName, lastName, number } = req.body;

      const userExists = await usersCollection.findOne({ email });
      if (userExists) {
        return res.status(409).send({ message: 'User already exists' });
      }

      // 🔒 role whitelist
      const allowedRoles = ['user', 'provider'];
      const safeRole = allowedRoles.includes(role) ? role : 'user';

      const user = {

        email,
        role: safeRole,
        firstName,
        lastName,
        number,
        isApproved: safeRole === "provider" ? false : true,
        // blocked: false,
        created_at: new Date(),
        lastLogin: new Date()
      };

      const result = await usersCollection.insertOne(user);
      res.status(201).send(result);
    });



   

    app.get('/users', verifyFBToken, async (req, res) => {
      const { email } = req.query;

      try {
        if (!email) {
          const allUsers = await usersCollection.find().toArray();
          return res.send(allUsers);
        }

        const users = await usersCollection.find({ email }).toArray();

        if (users.length === 0) {
          return res.status(404).send({ message: "Provider not found" });
        }

        res.send(users);

      } catch (error) {
        console.error("Fetch users error:", error);
        res.status(500).send({ message: "Failed to fetch users" });
      }
    });


    app.patch('/users/:id', verifyFBToken, async (req, res) => {
      const { id } = req.params;
      const { lastLogin } = req.body;

      try {
        const result = await usersCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: { lastLogin: lastLogin || new Date() } }
        );
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: 'Failed to update user', error });
      }
    });



    //profile 
    app.get("/user/profile", verifyFBToken, async (req, res) => {
      try {
        const email = req.decoded.email;
        const user = await usersCollection.findOne({ email });
        if (!user) return res.status(404).send({ message: "User not found" });

        //  Blocked check
        if (user.blocked) {
          return res.status(403).send({ message: "Your account is blocked. Contact admin." });
        }

        res.send(user);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: "Failed to fetch profile" });
      }
    });

    app.put("/user/profile", verifyFBToken, async (req, res) => {
      try {
        const email = req.decoded.email;
        const { firstName, lastName, number, profileImage } = req.body;

        const updateData = {};
        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;
        if (number) updateData.number = number;
        if (profileImage) updateData.profileImage = profileImage;

        const result = await usersCollection.updateOne(
          { email },
          { $set: updateData }
        );

        if (result.modifiedCount > 0) {
          res.send({ updated: true });
        } else {
          res.send({ updated: false });
        }
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: "Failed to update profile" });
      }
    });

    app.delete("/user/profile", verifyFBToken, async (req, res) => {
      try {
        const email = req.decoded.email;

        const result = await usersCollection.deleteOne({ email });
        if (result.deletedCount > 0) {
          res.send({ deleted: true });
        } else {
          res.status(404).send({ deleted: false, message: "User not found" });
        }
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: "Failed to delete account" });
      }
    });



    //admin
    app.get("/admin/users",
      verifyFBToken,
      verifyAdmin,
      async (req, res) => {

        const users = await usersCollection.find().toArray();
        res.send(users);
      });

    

    app.patch("/admin/block-user/:id", verifyFBToken, verifyAdmin, async (req, res) => {
      const id = req.params.id;
      const { blocked } = req.body;
      const blockedBoolean = blocked === true || blocked === "true";

      if (typeof blocked !== "boolean") {
        return res.status(400).send({ message: "Blocked status must be boolean" });
      }

      const result = await usersCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: { blocked: blockedBoolean } }
      );

      res.send({ success: true, blocked });
    });


    // ✅ Approve provider
app.patch(
  "/admin/approve-provider/:id",
  verifyFBToken,
  verifyAdmin,
  async (req, res) => {
    const id = req.params.id;

    await usersCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { isApproved: true } }
    );

    res.send({ success: true });
  }
);

// ❌ Reject provider
app.patch(
  "/admin/reject-provider/:id",
  verifyFBToken,
  verifyAdmin,
  async (req, res) => {
    const id = req.params.id;

    await usersCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { isApproved: false } }
    );

    res.send({ success: true });
  }
);


 

    //  Contact message save
    app.post('/contact', async (req, res) => {
      try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
          return res.status(400).send({ message: "All fields required" });
        }

        const contactMessage = {
          name,
          email,
          subject,
          message,
          status: "unread",

          createdAt: new Date()
        };

        const result = await contactCollection.insertOne(contactMessage);

        res.send({ success: true, insertedId: result.insertedId });
      } catch (error) {
        res.status(500).send({ success: false });
      }
    });


    // Admin: get all contact messages
    app.get(
      '/admin/contact-messages',
      verifyFBToken,
      verifyAdmin,
      async (req, res) => {
        const messages = await contactCollection
          .find()
          .sort({ createdAt: -1 })
          .toArray();

        res.send(messages);
      }
    );

    //  Admin: mark contact message as READ
    app.patch(
      '/admin/contact-messages/:id/read',
      verifyFBToken,
      verifyAdmin,
      async (req, res) => {
        const id = req.params.id;

        const result = await contactCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: { status: "read" } }
        );

        res.send({ success: true });
      }
    );


    //  Admin: reply to contact message
    app.post(
      "/admin/contact-messages/:id/reply",
      verifyFBToken,
      verifyAdmin,
      async (req, res) => {
        try {
          const id = req.params.id;
          const { reply } = req.body;

          if (!reply) {
            return res.status(400).send({ message: "Reply text required" });
          }

          const result = await contactCollection.updateOne(
            { _id: new ObjectId(id) },
            {
              $set: {
                "reply.text": reply,
                "reply.repliedAt": new Date(),
                status: "read"
              }
            }
          );

          res.send({ success: true });
        } catch (error) {
          console.error("Reply error:", error);
          res.status(500).send({ success: false });
        }
      }
    );



    //  Admin: delete contact message
    app.delete(
      "/admin/contact-messages/:id",
      verifyFBToken,
      verifyAdmin,
      async (req, res) => {
        try {
          const id = req.params.id;

          const result = await contactCollection.deleteOne({
            _id: new ObjectId(id)
          });

          res.send({ success: true });
        } catch (error) {
          console.error("Delete error:", error);
          res.status(500).send({ success: false });
        }
      }
    );


    //bookings

   

    app.post('/bookings', verifyFBToken, async (req, res) => {
      try {
        const booking = req.body;

        const {
          userId,
          providerId,
          serviceId,
          date,
          time
        } = booking;

        // 1️⃣ Required field check
        if (!userId || !providerId || !serviceId || !date || !time) {
          return res.status(400).send({ message: "Missing required fields" });
        }

        
        const existingBooking = await bookingsCollection.findOne({
          providerId: providerId,
          date: date,
          time: time,
          status: { $in: ["pending", "accepted"] }
        });

        if (existingBooking) {
          return res.status(409).send({
            success: false,
            message: "This time slot is already booked"
          });
        }

        // 3️⃣ Create booking
        const newBooking = {
          ...booking,
          status: "pending",
          paymentStatus: "unpaid",
          createdAt: new Date(),
          updatedAt: new Date()
        };



        // Validate provider
        const provider = await usersCollection.findOne({ _id: new ObjectId(booking.providerId), role: "provider" });
        if (!provider) {
          return res.status(400).send({ message: "Provider not registered" });
        }


        const result = await bookingsCollection.insertOne(newBooking);

        res.status(201).send({
          success: true,
          bookingId: result.insertedId,
          message: "Booking created successfully"
        });

      } catch (error) {
        console.error("Booking error:", error);
        res.status(500).send({ message: "Failed to create booking" });
      }
    });


    // 🔹 Get user's bookings
    app.get('/bookings/user/:userId', verifyFBToken, async (req, res) => {
      try {
        const { userId } = req.params;
        const bookings = await bookingsCollection
          .find({ userId: userId })
          .sort({ createdAt: -1 })
          .toArray();
        res.send(bookings);
      } catch (error) {
        res.status(500).send({ message: "Failed to fetch bookings" });
      }
    });

    // 🔹 Get provider's bookings
    app.get('/bookings/provider/:providerId', verifyFBToken, 
      verifyProviderApproved,
      async (req, res) => {
      try {
        const { providerId } = req.params;
        const bookings = await bookingsCollection
          .find({ providerId: providerId })
          .sort({ createdAt: -1 })
          .toArray();
        res.send(bookings);
      } catch (error) {
        res.status(500).send({ message: "Failed to fetch bookings" });
      }
    });

    // 🔹 Update booking status
    app.patch('/bookings/:id', verifyFBToken, 
      verifyProviderApproved,
      
      async (req, res) => {
      try {
        const { id } = req.params;
        const { status } = req.body;

        // allowed status change
        if (!["accepted", "completed"].includes(status)) {
          return res.status(400).send({ message: "Invalid status" });
        }


        const result = await bookingsCollection.updateOne(
          { _id: new ObjectId(id) },
          {
            $set: {
              status: status,
              updatedAt: new Date()
            }
          }
        );

        res.send({ success: true });
      } catch (error) {
        res.status(500).send({ message: "Failed to update booking" });
      }
    });


    //order cancel
    
    app.patch('/bookings/:id/cancel', verifyFBToken, async (req, res) => {
      try {
        const { id } = req.params;

        const result = await bookingsCollection.updateOne(
          { _id: new ObjectId(id) },
          {
            $set: {
              status: "cancelled",
              updatedAt: new Date()
            }
          }
        );

        if (result.modifiedCount === 0) {
          return res.status(404).send({ success: false });
        }

        res.send({ success: true });
      } catch (error) {
        console.error("Cancel booking error:", error);
        res.status(500).send({ success: false });
      }
    });

    //user dashboard
    
    app.get("/user/dashboard-summary", verifyFBToken, async (req, res) => {
      try {
        const email = req.decoded.email;

        // user খুঁজে বের করা
        const user = await usersCollection.findOne({ email });
        if (!user) {
          return res.status(404).send({ message: "User not found" });
        }

        
        const bookings = await bookingsCollection.find({
          userId: user._id.toString()
        }).toArray();

        const totalBookings = bookings.length;

       
        const totalSpent = bookings
          .filter(b => b.status === "completed" || b.status === "accepted")
          .reduce((sum, b) => sum + Number(b.price || 0), 0);

        // 🔹 Reviews Given
        const reviews = await reviewsCollection.find({ userId: user._id.toString() }).toArray();
        const reviewsGiven = reviews.length;

        // 🔹 Services Used
        const servicesUsed = [...new Set(bookings.map(b => b.serviceId))].length;


        res.send({
          totalBookings,
          totalSpent,
          reviewsGiven,
          servicesUsed
        });
      } catch (error) {
        console.error("Dashboard summary error:", error);
        res.status(500).send({ message: "Failed to load dashboard summary" });
      }
    });

    //provider dashboard
    
    app.get("/provider/dashboard-summary", verifyFBToken,
      verifyProviderApproved, async (req, res) => {
      try {
        const email = req.decoded.email;

        
        const provider = await usersCollection.findOne({ email, role: "provider" });

        if (!provider) {
          return res.status(404).send({ message: "Provider not found" });
        }

        
        const bookings = await bookingsCollection.find({
          providerId: provider._id.toString()
        }).toArray();

        const totalBookings = bookings.length;

        const completedBookings = bookings.filter(b => b.status === "completed");

        const totalEarnings = completedBookings.reduce(
          (sum, b) => sum + Number(b.price || 0),
          0
        );

        const pendingCount = bookings.filter(b => b.status === "pending").length;
        const acceptedCount = bookings.filter(b => b.status === "accepted").length;

        res.send({
          totalBookings,
          totalEarnings,
          pendingCount,
          acceptedCount
        });

      } catch (error) {
        console.error("Provider dashboard error:", error);
        res.status(500).send({ message: "Failed to load provider dashboard" });
      }
    });




    // ========== REVIEWS API ==========

    // ✅ Create a new review
    app.post('/reviews', verifyFBToken, async (req, res) => {
      try {
        const review = req.body;

        // Check if already reviewed
        const existingReview = await reviewsCollection.findOne({
          userId: review.userId,
          bookingId: review.bookingId
        });

        if (existingReview) {
          return res.status(400).send({
            success: false,
            message: "You already reviewed this service"
          });
        }

        const newReview = {
          ...review,
          createdAt: new Date(),
          updatedAt: new Date()
        };

        const result = await reviewsCollection.insertOne(newReview);

        res.status(201).send({
          success: true,
          reviewId: result.insertedId
        });
      } catch (error) {
        console.error("Review error:", error);
        res.status(500).send({ success: false });
      }
    });

    // ✅ Get user's reviews
    app.get('/reviews/user/:userId', verifyFBToken, async (req, res) => {
      try {
        const { userId } = req.params;
        const reviews = await reviewsCollection
          .find({ userId: userId })
          .sort({ createdAt: -1 })
          .toArray();
        res.send(reviews);
      } catch (error) {
        res.status(500).send({ message: "Failed to fetch reviews" });
      }
    });

    // ✅ Get provider's reviews
    app.get('/reviews/provider/:providerId', verifyFBToken, async (req, res) => {
      try {
        const { providerId } = req.params;
        const reviews = await reviewsCollection
          .find({ providerId: providerId })
          .sort({ createdAt: -1 })
          .toArray();
        res.send(reviews);
      } catch (error) {
        res.status(500).send({ message: "Failed to fetch reviews" });
      }
    });

    // ✅ Get reviews for a specific service
    app.get('/reviews/service/:serviceId', async (req, res) => {
      try {
        const { serviceId } = req.params;
        const reviews = await reviewsCollection
          .find({ serviceId: serviceId })
          .sort({ createdAt: -1 })
          .toArray();
        res.send(reviews);
      } catch (error) {
        res.status(500).send({ message: "Failed to fetch reviews" });
      }
    });

    // ✅ Update review
    app.patch('/reviews/:id', verifyFBToken, async (req, res) => {
      try {
        const { id } = req.params;
        const { rating, comment } = req.body;

        const result = await reviewsCollection.updateOne(
          { _id: new ObjectId(id) },
          {
            $set: {
              rating,
              comment,
              updatedAt: new Date()
            }
          }
        );

        res.send({ success: true });
      } catch (error) {
        res.status(500).send({ message: "Failed to update review" });
      }
    });

    // ✅ Delete review
    app.delete('/reviews/:id', verifyFBToken, async (req, res) => {
      try {
        const { id } = req.params;
        await reviewsCollection.deleteOne({ _id: new ObjectId(id) });
        res.send({ success: true });
      } catch (error) {
        res.status(500).send({ message: "Failed to delete review" });
      }
    });


    //provider profile 
    app.get("/provider/profile", verifyFBToken, async (req, res) => {
      try {
        const email = req.decoded.email; // ✅ FIX HERE

        const provider = await usersCollection.findOne({
          email,
          role: "provider",
        });

        if (!provider) {
          return res.status(404).send({ message: "Provider not found" });
        }

        res.send(provider);
      } catch (error) {
        console.error("Provider profile error:", error);
        res.status(500).send({ message: "Failed to load provider profile" });
      }
    });




// Admin: get all bookings
app.get("/admin/all-bookings", verifyFBToken, verifyAdmin, async (req, res) => {
  try {
    const bookings = await bookingsCollection.find().sort({ createdAt: -1 }).toArray();
    res.send(bookings);
  } catch (error) {
    console.error("Failed to fetch bookings:", error);
    res.status(500).send({ message: "Failed to fetch bookings" });
  }
});






    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

  }
}

run().catch(console.dir);




app.get('/', (req, res) => {
  res.send('home service is getting')
})

app.listen(port, () => {
  console.log(`home service is running ${port}`)
})
