import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-addb5ee8/health", (c) => {
  return c.json({ status: "ok" });
});

// Signup endpoint
app.post("/make-server-addb5ee8/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, password, role, grade, avatar } = body;

    // Validate required fields
    if (!name || !email || !password) {
      return c.json({ error: "Name, email, and password are required" }, 400);
    }

    // Validate role-specific requirements
    if (role === "student" && !grade) {
      return c.json({ error: "Grade is required for students" }, 400);
    }

    // Check if user already exists
    const existingUser = await kv.get(`user:${email}`);
    if (existingUser) {
      return c.json({ error: "Email already registered" }, 400);
    }

    // Create new user with initial data
    const userData = {
      user: {
        name,
        email,
        role: role || "student",
        grade,
        avatar: avatar || "🎯",
      },
      password, // In production, this should be hashed
      userPoints: 0,
      userLevel: 1,
      badges: [
        { id: 1, name: "First Steps", icon: "🌱", earned: false },
        { id: 2, name: "Water Warrior", icon: "💧", earned: false },
        { id: 3, name: "Eco Champion", icon: "🌍", earned: false },
        { id: 4, name: "Energy Saver", icon: "⚡", earned: false },
        { id: 5, name: "Plastic Fighter", icon: "♻️", earned: false },
        { id: 6, name: "Nature Lover", icon: "🦋", earned: false },
        { id: 7, name: "Quiz Master", icon: "🧠", earned: false },
        { id: 8, name: "Challenge Hero", icon: "🎯", earned: false },
        { id: 9, name: "Game Champion", icon: "🎮", earned: false },
        { id: 10, name: "Eco Legend", icon: "👑", earned: false },
      ],
      completedModules: 0,
      completedChallenges: 0,
      completedGames: 0,
      completedStories: 0,
      perfectQuizzes: 0,
      completedModuleNames: [],
      xpHistory: [
        {
          id: `${Date.now()}-welcome`,
          type: "badge",
          title: "Welcome to EcoQuest! 🎉",
          description: "Your sustainability journey begins now!",
          icon: "🌱",
          timestamp: new Date().toISOString(),
        },
      ],
      streak: 0,
      createdAt: new Date().toISOString(),
    };

    // Store user in KV store
    await kv.set(`user:${email}`, userData);

    console.log(`New user signup successful: ${email}`);

    // Return user data (without password)
    const { password: _, ...userDataWithoutPassword } = userData;
    return c.json({ success: true, data: userDataWithoutPassword }, 201);
  } catch (error) {
    console.error("Signup error:", error);
    return c.json({ error: "Signup failed", details: error.message }, 500);
  }
});

// Login endpoint
app.post("/make-server-addb5ee8/login", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    // Validate required fields
    if (!email || !password) {
      return c.json({ error: "Email and password are required" }, 400);
    }

    // Get user from database
    const userData = await kv.get(`user:${email}`);
    
    if (!userData) {
      return c.json({ error: "User not found" }, 404);
    }

    // Verify password
    if (userData.password !== password) {
      return c.json({ error: "Incorrect password" }, 401);
    }

    console.log(`User login successful: ${email}`);

    // Return user data (without password)
    const { password: _, ...userDataWithoutPassword } = userData;
    return c.json({ success: true, data: userDataWithoutPassword });
  } catch (error) {
    console.error("Login error:", error);
    return c.json({ error: "Login failed", details: error.message }, 500);
  }
});

// Update user data endpoint
app.put("/make-server-addb5ee8/user", async (c) => {
  try {
    const body = await c.req.json();
    const { email, userData } = body;

    if (!email) {
      return c.json({ error: "Email is required" }, 400);
    }

    // Get existing user data
    const existingData = await kv.get(`user:${email}`);
    
    if (!existingData) {
      return c.json({ error: "User not found" }, 404);
    }

    // Merge with new data, preserving password and createdAt
    const updatedData = {
      ...existingData,
      ...userData,
      password: existingData.password, // Keep original password
      createdAt: existingData.createdAt, // Keep original creation date
    };

    // Update in database
    await kv.set(`user:${email}`, updatedData);

    console.log(`User data updated: ${email}`);

    // Return updated data (without password)
    const { password: _, ...userDataWithoutPassword } = updatedData;
    return c.json({ success: true, data: userDataWithoutPassword });
  } catch (error) {
    console.error("Update user error:", error);
    return c.json({ error: "Update failed", details: error.message }, 500);
  }
});

// Get leaderboard endpoint
app.get("/make-server-addb5ee8/leaderboard", async (c) => {
  try {
    // Get all users
    const allUsers = await kv.getByPrefix("user:");
    
    // Filter out staff users and transform data, then sort by points
    const leaderboard = allUsers
      .filter((userData: any) => userData.user?.role !== "staff")
      .map((userData: any) => {
        const earnedBadgesCount = userData.badges?.filter((b: any) => b.earned).length || 0;
        
        return {
          name: userData.user?.name || "Anonymous",
          email: userData.user?.email || "",
          avatar: userData.user?.avatar || "🎯",
          points: userData.userPoints || 0,
          level: userData.userLevel || 1,
          streak: userData.streak || 0,
          badges: earnedBadgesCount,
          completedChallenges: userData.completedChallenges || 0,
        };
      })
      .sort((a, b) => b.points - a.points);

    console.log(`Leaderboard fetched: ${leaderboard.length} users`);

    return c.json({ success: true, data: leaderboard });
  } catch (error) {
    console.error("Leaderboard fetch error:", error);
    return c.json({ error: "Failed to fetch leaderboard", details: error.message }, 500);
  }
});

// Get specific user data endpoint
app.get("/make-server-addb5ee8/user/:email", async (c) => {
  try {
    const email = c.req.param("email");
    
    const userData = await kv.get(`user:${email}`);
    
    if (!userData) {
      return c.json({ error: "User not found" }, 404);
    }

    console.log(`User data fetched: ${email}`);

    // Return user data (without password)
    const { password: _, ...userDataWithoutPassword } = userData;
    return c.json({ success: true, data: userDataWithoutPassword });
  } catch (error) {
    console.error("Get user error:", error);
    return c.json({ error: "Failed to get user", details: error.message }, 500);
  }
});

// Get all students endpoint (for teachers/staff)
app.get("/make-server-addb5ee8/all-students", async (c) => {
  try {
    // Get all users
    const allUsers = await kv.getByPrefix("user:");
    
    // Return all user data (without passwords)
    const students = allUsers.map((userData: any) => {
      const { password: _, ...userDataWithoutPassword } = userData;
      return userDataWithoutPassword;
    });

    console.log(`All students fetched: ${students.length} users`);

    return c.json({ success: true, students });
  } catch (error) {
    console.error("Get all students error:", error);
    return c.json({ error: "Failed to fetch students", details: error.message }, 500);
  }
});

Deno.serve(app.fetch);