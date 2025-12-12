import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  ArrowLeft,
  User,
  Lock,
  Mail,
} from "lucide-react";
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface AuthPageProps {
  onLogin: (userData: any) => void;
  onBack: () => void;
}

export function AuthPage({ onLogin, onBack }: AuthPageProps) {
  const [isSignup, setIsSignup] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "staff">("student");
  const [grade, setGrade] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("🎯");
  const [errors, setErrors] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

  const avatars = [
    "🎯",
    "🌟",
    "🚀",
    "🦸",
    "🧙",
    "🦊",
    "🐼",
    "🦋",
    "🌺",
    "🌈",
    "⚡",
    "💎",
  ];

  const validateForm = () => {
    const newErrors: any = {};

    if (isSignup && !name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    } else {
      // Check if email is Gmail or .edu
      const isGmail = email
        .toLowerCase()
        .endsWith("@gmail.com");
      const isEdu = email.toLowerCase().endsWith(".edu");

      if (!isGmail && !isEdu) {
        newErrors.email =
          "Only Gmail and .edu email addresses are accepted";
      }
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    if (isSignup && role === "student" && !grade) {
      newErrors.grade = "Grade is required for students";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      
      try {
        const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-addb5ee8`;
        
        if (isSignup) {
          // Signup via API
          const response = await fetch(`${serverUrl}/signup`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
            body: JSON.stringify({
              name,
              email,
              password,
              role,
              grade: role === "student" ? grade : "Staff",
              avatar: selectedAvatar,
            }),
          });

          const result = await response.json();

          if (!response.ok) {
            setErrors({ email: result.error || 'Signup failed' });
            setIsLoading(false);
            return;
          }

          console.log('Signup successful:', result);

          // Set as current user
        localStorage.setItem('ecoquest_current_user', email);
        
        // Initialize new user data with New User badge earned
        const initialUserData = {
          user: {
            name,
            email,
            role,
            grade: role === "student" ? grade : "Staff",
            avatar: selectedAvatar,
          },
          userPoints: 0,
          userLevel: 1,
          badges: [
            { id: 1, name: 'First Steps', icon: '🌱', earned: false },
            { id: 2, name: 'Water Warrior', icon: '💧', earned: false },
            { id: 3, name: 'Eco Champion', icon: '🌍', earned: false },
            { id: 4, name: 'Energy Saver', icon: '⚡', earned: false },
            { id: 5, name: 'Plastic Fighter', icon: '♻️', earned: false },
            { id: 6, name: 'Nature Lover', icon: '🦋', earned: false },
            { id: 7, name: 'Quiz Master', icon: '🧠', earned: false },
            { id: 8, name: 'Challenge Hero', icon: '🎯', earned: false },
            { id: 9, name: 'Game Champion', icon: '🎮', earned: false },
            { id: 10, name: 'Eco Legend', icon: '👑', earned: false },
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
              type: 'badge',
              title: 'Welcome to EcoQuest! 🎉',
              description: 'Your sustainability journey begins now!',
              icon: '🌱',
              timestamp: new Date(),
            }
          ],
          streak: 0,
        };
        
        localStorage.setItem(`ecoquest_user_${email}`, JSON.stringify(initialUserData));
        
        // Set as current user in localStorage
          localStorage.setItem("ecoquest_current_user", email);

          // Also store in localStorage for offline support
          localStorage.setItem(
            `ecoquest_user_${email}`,
            JSON.stringify(result.data),
          );

          onLogin({
            name,
            email,
            role,
            grade: role === "student" ? grade : "Staff",
            avatar: selectedAvatar,
          });
        } else {
          // Login via API
          const response = await fetch(`${serverUrl}/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
            body: JSON.stringify({
              email,
              password,
            }),
          });

          const result = await response.json();

          if (!response.ok) {
            if (result.error === "User not found") {
              setErrors({ email: "Email not found. Please sign up." });
            } else if (result.error === "Incorrect password") {
              setErrors({ password: "Incorrect password. Please try again." });
            } else {
              setErrors({ email: result.error || 'Login failed' });
            }
            setIsLoading(false);
            return;
          }

          console.log('Login successful:', result);

          // Set as current user in localStorage
          localStorage.setItem("ecoquest_current_user", email);

          // Store in localStorage for offline support
          localStorage.setItem(
            `ecoquest_user_${email}`,
            JSON.stringify(result.data),
          );

          // Successful login
          onLogin({
            name: result.data.user.name,
            email: result.data.user.email,
            role: result.data.user.role || "student",
            grade: result.data.user.grade,
            avatar: result.data.user.avatar,
          });
        }
      } catch (error) {
        console.error('Auth error:', error);
        setErrors({ 
          email: 'Connection error. Please check your internet connection.' 
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleGuestMode = () => {
    onLogin({
      name: "Guest User",
      email: "guest@ecoquest.com",
      grade: "Guest",
      avatar: "🎯",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-950 to-emerald-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-lime-300 hover:text-lime-400 mb-6 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-950/95 backdrop-blur-sm rounded-3xl shadow-2xl shadow-lime-500/20 border-4 border-lime-500 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 p-8 text-center border-b-4 border-lime-500">
            <div className="w-20 h-20 bg-lime-500/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-lime-500 animate-pulse">
              <Sparkles className="w-10 h-10 text-lime-300" />
            </div>
            <h2 className="text-lime-300 mb-2">
              {isSignup ? "Join EcoQuest" : "Welcome Back"}
            </h2>
            <p className="text-gray-400">
              {isSignup
                ? "Start your eco-learning journey"
                : "Continue your eco journey"}
            </p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignup && (
                <>
                  {/* Role Selection */}
                  <div>
                    <label className="block text-lime-300 mb-2">
                      I am a
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setRole("student");
                          setErrors({});
                        }}
                        className={`py-3 px-4 rounded-xl border-2 transition-all ${
                          role === "student"
                            ? "bg-gradient-to-br from-lime-400 to-green-500 border-lime-600 text-gray-900 shadow-lg"
                            : "bg-green-900/50 border-lime-500 text-lime-300 hover:bg-green-800/50"
                        }`}
                      >
                        🎓 Student
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRole("staff");
                          setGrade("");
                          setErrors({});
                        }}
                        className={`py-3 px-4 rounded-xl border-2 transition-all ${
                          role === "staff"
                            ? "bg-gradient-to-br from-lime-400 to-green-500 border-lime-600 text-gray-900 shadow-lg"
                            : "bg-green-900/50 border-lime-500 text-lime-300 hover:bg-green-800/50"
                        }`}
                      >
                        👨‍🏫 Teacher/Staff
                      </button>
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-lime-300 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) =>
                          setName(e.target.value)
                        }
                        className="w-full pl-11 pr-4 py-3 bg-green-900/50 border-2 border-lime-500 rounded-xl focus:border-lime-400 focus:outline-none transition-all text-gray-200 placeholder-gray-500"
                        placeholder="Enter your name"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Avatar Selection */}
                  <div>
                    <label className="block text-lime-300 mb-2">
                      Choose Your Avatar
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {avatars.map((avatar) => (
                        <button
                          key={avatar}
                          type="button"
                          onClick={() =>
                            setSelectedAvatar(avatar)
                          }
                          className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${
                            selectedAvatar === avatar
                              ? "bg-gradient-to-br from-lime-400 to-green-500 shadow-lg scale-110 border-2 border-lime-600"
                              : "bg-green-900/50 hover:bg-green-800/50 border-2 border-lime-500"
                          }`}
                        >
                          {avatar}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grade - Only show for students */}
                  {role === "student" && (
                    <div>
                      <label className="block text-lime-300 mb-2">
                        Grade / Class
                      </label>
                      <select
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full px-4 py-3 bg-green-900/50 border-2 border-lime-500 rounded-xl focus:border-lime-400 focus:outline-none transition-all text-gray-200"
                      >
                        <option value="">
                          Select your grade
                        </option>
                        <option value="Grade 1">Grade 1</option>
                        <option value="Grade 2">Grade 2</option>
                        <option value="Grade 3">Grade 3</option>
                        <option value="Grade 4">Grade 4</option>
                        <option value="Grade 5">Grade 5</option>
                        <option value="Grade 6">Grade 6</option>
                        <option value="Grade 7">Grade 7</option>
                        <option value="Grade 8">Grade 8</option>
                        <option value="Grade 9">Grade 9</option>
                        <option value="Grade 10">Grade 10</option>
                        <option value="Grade 11">Grade 11</option>
                        <option value="Grade 12">Grade 12</option>
                        <option value="College">College</option>
                      </select>
                      {errors.grade && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.grade}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* Email */}
              <div>
                <label className="block text-lime-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-green-900/50 border-2 border-lime-500 rounded-xl focus:border-lime-400 focus:outline-none transition-all text-gray-200 placeholder-gray-500"
                    placeholder="your@email.com"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.email}
                  </p>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Only Gmail (@gmail.com) and educational (.edu)
                  emails accepted
                </p>
              </div>

              {/* Password */}
              <div>
                <label className="block text-lime-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    className="w-full pl-11 pr-4 py-3 bg-green-900/50 border-2 border-lime-500 rounded-xl focus:border-lime-400 focus:outline-none transition-all text-gray-200 placeholder-gray-500"
                    placeholder="Enter password"
                  />
                </div>
                {errors.password && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.password}
                  </p>
                )}
                {isSignup && (
                  <p className="text-sm text-gray-500 mt-1">
                    Must be at least 6 characters
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-lime-500 via-green-500 to-emerald-600 hover:from-lime-600 hover:via-green-600 hover:to-emerald-700 text-gray-900 py-4 rounded-xl transition-all shadow-lg shadow-lime-500/50 border-2 border-lime-400 hover:scale-105"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 text-gray-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.928l3-2.647z"></path>
                    </svg>
                    <span className="ml-2">Loading...</span>
                  </div>
                ) : (
                  isSignup ? "Create Account" : "Login"
                )}
              </button>
            </form>

            {/* Toggle */}
            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setIsSignup(!isSignup);
                  setErrors({});
                }}
                className="text-lime-300 hover:text-lime-400 transition-all"
              >
                {isSignup
                  ? "Already have an account? Login"
                  : "Don't have an account? Sign up"}
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-lime-500/30"></div>
              <span className="text-gray-500 text-sm">OR</span>
              <div className="flex-1 h-px bg-lime-500/30"></div>
            </div>

            {/* Guest Mode */}
            <button
              onClick={handleGuestMode}
              className="w-full bg-green-900/50 hover:bg-green-800/50 text-lime-300 py-4 rounded-xl border-4 border-lime-500 transition-all hover:shadow-lg backdrop-blur-sm"
            >
              Continue as Guest
            </button>

            <p className="text-sm text-gray-500 text-center mt-4">
              Guest mode: Limited features, no data saving
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}