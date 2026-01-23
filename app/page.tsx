import { getCurrentUser } from "@/lib/actions/auth.action";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import MobileNav from "@/components/MobileNav";

export default async function LandingPage() {
  const user = await getCurrentUser();

  // If authenticated, redirect based on onboarding status
  if (user) {
    if (user.onboardingCompleted) {
      redirect("/dashboard");
    } else {
      redirect("/onboarding");
    }
  }

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="OraCruit Logo" width={38} height={32} />
          <h2 className="text-primary-100 text-2xl font-bold">OraCruit</h2>
        </Link>
        <div className="hidden lg:flex gap-4">
          <Button
            asChild
            variant="ghost"
            className="text-light-100 hover:text-white"
          >
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild className="btn-primary">
            <Link href="/sign-up">Get Started</Link>
          </Button>
        </div>
        <MobileNav />
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 md:px-16 py-20 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-2 rounded-full bg-primary-200/10 text-primary-200 text-sm font-medium">
                AI-Powered Interview Preparation
              </span>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Master Your
                <span className="text-primary-200 block">Job Interviews</span>
                With AI
              </h1>
              <p className="text-light-100 text-lg md:text-xl max-w-xl">
                Practice real interview scenarios with our AI interviewer. Get
                instant, personalized feedback and improve your skills before
                the big day.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="btn-primary text-lg px-8 py-6">
                <Link href="/sign-up">Start Practicing Free</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="btn-secondary text-lg px-8 py-6"
              >
                <Link href="#how-it-works">See How It Works</Link>
              </Button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-200">500+</p>
                <p className="text-light-400 text-sm">Practice Sessions</p>
              </div>
              <div className="h-12 w-px bg-light-600" />
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-200">95%</p>
                <p className="text-light-400 text-sm">User Satisfaction</p>
              </div>
              <div className="h-12 w-px bg-light-600" />
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-200">24/7</p>
                <p className="text-light-400 text-sm">Available</p>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative blue-gradient-dark rounded-3xl p-8 border border-primary-200/20">
              <Image
                src="/robot.png"
                alt="AI Interview Assistant"
                width={500}
                height={500}
                className="w-full h-auto"
                priority
              />
              <div className="absolute -bottom-6 -left-6 bg-dark-200 rounded-2xl p-4 border border-light-600/20 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-success-100 flex items-center justify-center">
                    <Image src="/star.svg" alt="star" width={20} height={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      Real-time Feedback
                    </p>
                    <p className="text-light-400 text-sm">
                      Get scores instantly
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-16 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="text-primary-200">Ace Your Interview</span>
          </h2>
          <p className="text-light-100 text-lg max-w-2xl mx-auto">
            Our AI-powered platform provides comprehensive interview preparation
            with real-time feedback and analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="card-border">
            <div className="card p-8 h-full">
              <div className="size-14 rounded-xl bg-primary-200/10 flex items-center justify-center mb-6">
                <Image src="/ai-avatar.png" alt="AI" width={32} height={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                AI Voice Interviewer
              </h3>
              <p className="text-light-100">
                Practice with a realistic AI interviewer that adapts to your
                responses and asks follow-up questions just like a real
                interview.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="card-border">
            <div className="card p-8 h-full">
              <div className="size-14 rounded-xl bg-primary-200/10 flex items-center justify-center mb-6">
                <Image src="/star.svg" alt="Feedback" width={32} height={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Instant Scoring</h3>
              <p className="text-light-100">
                Get detailed scores across multiple categories including
                communication, technical knowledge, and cultural fit.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="card-border">
            <div className="card p-8 h-full">
              <div className="size-14 rounded-xl bg-primary-200/10 flex items-center justify-center mb-6">
                <Image
                  src="/tech.svg"
                  alt="Tech Stack"
                  width={32}
                  height={32}
                />
              </div>
              <h3 className="text-xl font-semibold mb-3">Custom Tech Stacks</h3>
              <p className="text-light-100">
                Generate interviews tailored to your target role and tech stack.
                From React to Node.js, we've got you covered.
              </p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="card-border">
            <div className="card p-8 h-full">
              <div className="size-14 rounded-xl bg-primary-200/10 flex items-center justify-center mb-6">
                <Image
                  src="/calendar.svg"
                  alt="Progress"
                  width={32}
                  height={32}
                />
              </div>
              <h3 className="text-xl font-semibold mb-3">Track Progress</h3>
              <p className="text-light-100">
                View your interview history and track improvement over time with
                detailed analytics and insights.
              </p>
            </div>
          </div>

          {/* Feature 5 */}
          <div className="card-border">
            <div className="card p-8 h-full">
              <div className="size-14 rounded-xl bg-primary-200/10 flex items-center justify-center mb-6">
                <Image
                  src="/profile.svg"
                  alt="Personalized"
                  width={32}
                  height={32}
                />
              </div>
              <h3 className="text-xl font-semibold mb-3">Personalized Tips</h3>
              <p className="text-light-100">
                Receive specific feedback on your strengths and areas for
                improvement to focus your preparation.
              </p>
            </div>
          </div>

          {/* Feature 6 */}
          <div className="card-border">
            <div className="card p-8 h-full">
              <div className="size-14 rounded-xl bg-primary-200/10 flex items-center justify-center mb-6">
                <Image
                  src="/globe.svg"
                  alt="Available"
                  width={32}
                  height={32}
                />
              </div>
              <h3 className="text-xl font-semibold mb-3">Practice Anytime</h3>
              <p className="text-light-100">
                Available 24/7 from anywhere in the world. Practice whenever
                you're ready, on your schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="px-6 md:px-16 py-20 max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How <span className="text-primary-200">It Works</span>
          </h2>
          <p className="text-light-100 text-lg max-w-2xl mx-auto">
            Get started in minutes with our simple 3-step process
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="relative">
            <div className="blue-gradient-dark rounded-2xl p-8 border border-primary-200/20 h-full">
              <div className="absolute -top-4 -left-4 size-12 rounded-full bg-primary-200 flex items-center justify-center">
                <span className="text-dark-100 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 mt-4">
                Generate Interview
              </h3>
              <p className="text-light-100">
                Tell our AI about your target role, experience level, and tech
                stack. We'll generate tailored interview questions just for you.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative">
            <div className="blue-gradient-dark rounded-2xl p-8 border border-primary-200/20 h-full">
              <div className="absolute -top-4 -left-4 size-12 rounded-full bg-primary-200 flex items-center justify-center">
                <span className="text-dark-100 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 mt-4">
                Practice with AI
              </h3>
              <p className="text-light-100">
                Have a realistic voice interview with our AI interviewer.
                Respond naturally as you would in a real interview.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative">
            <div className="blue-gradient-dark rounded-2xl p-8 border border-primary-200/20 h-full">
              <div className="absolute -top-4 -left-4 size-12 rounded-full bg-primary-200 flex items-center justify-center">
                <span className="text-dark-100 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 mt-4">Get Feedback</h3>
              <p className="text-light-100">
                Receive instant, detailed feedback with scores on communication,
                technical skills, and personalized improvement tips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-16 py-20 max-w-7xl mx-auto">
        <div className="card-cta">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 w-full">
            <div className="space-y-4 flex-1">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Ace Your Next Interview?
              </h2>
              <p className="text-light-100 text-lg max-w-xl">
                Join hundreds of candidates who have improved their interview
                skills with OraCruit. Start practicing today—it's free!
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="btn-primary text-lg px-8 py-6">
                <Link href="/sign-up">Create Free Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-light-600/20 mt-12">
        <div className="px-6 md:px-16 py-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                alt="OraCruit Logo"
                width={32}
                height={28}
              />
              <span className="text-primary-100 font-semibold">OraCruit</span>
            </Link>
            <p className="text-light-400 text-sm">
              © {new Date().getFullYear()} OraCruit. AI-Powered Interview
              Preparation.
            </p>
            <div className="flex gap-6">
              <Link
                href="/sign-in"
                className="text-light-100 hover:text-primary-200 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="text-light-100 hover:text-primary-200 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
