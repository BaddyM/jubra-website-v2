import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Provider as ReduxProvider } from "react-redux";

import appCss from "../styles.css?url";
import { store } from "@/api/store";
import { CartProvider } from "@/hooks/use-cart";
import { Navbar, MobileTopBar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Footer } from "@/components/Footer";
import { PageLoader } from "@/components/PageLoader";
import { Toaster } from "@/components/ui/sonner";

const initialLoaderStyles = `
  #app-initial-loader {
    position: fixed;
    inset: 0;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #0d1b3a 0%, #1a2a55 50%, #d44b2d 100%);
    transition: opacity 400ms ease-out;
  }
  #app-initial-loader .ring {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    border: 4px solid rgba(255,255,255,0.18);
    border-top-color: #f9b234;
    animation: jubra-spin 0.9s linear infinite;
  }
  #app-initial-loader .label {
    margin-top: 18px;
    color: white;
    font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
    font-weight: 700;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    font-size: 11px;
    opacity: 0.85;
  }
  @keyframes jubra-spin { to { transform: rotate(360deg); } }
  #app-initial-loader.opacity-0 { opacity: 0; }
`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-xl gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Jubra Educational Consults — Workbooks, Exams & Holiday Packages" },
      { name: "description", content: "Quality educational materials for learners from Baby Class to Primary Seven across Uganda." },
      { name: "author", content: "Jubra Educational Consults" },
      { property: "og:title", content: "Jubra Educational Consults" },
      { property: "og:description", content: "Workbooks, exams and holiday packages from Baby Class to P7." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "https://res.cloudinary.com/dvg5hl7oj/image/upload/v1778613958/jubra_logo_ggyjfs.png" },
      { rel: "shortcut icon", type: "image/png", href: "https://res.cloudinary.com/dvg5hl7oj/image/upload/v1778613958/jubra_logo_ggyjfs.png" },
      { rel: "apple-touch-icon", href: "https://res.cloudinary.com/dvg5hl7oj/image/upload/v1778613958/jubra_logo_ggyjfs.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <style dangerouslySetInnerHTML={{ __html: initialLoaderStyles }} />
      </head>
      <body>
        <div id="app-initial-loader" aria-hidden="true">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div className="ring" />
            <div className="label">Jubra Educational Consults</div>
          </div>
        </div>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <MobileTopBar />
            <main className="flex-1 pt-16 md:pt-24 pb-24 md:pb-0">
              <Outlet />
            </main>
            <Footer />
            <MobileBottomNav />
            <Toaster position="top-center" />
            <PageLoader />
          </div>
        </CartProvider>
      </QueryClientProvider>
    </ReduxProvider>
  );
}
