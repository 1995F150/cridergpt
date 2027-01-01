
import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { supabase } from '@/integrations/supabase/client';
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { OfflineProvider } from "@/contexts/OfflineContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { MaintenanceGuard } from "@/components/MaintenanceGuard";
import { OfflineBanner } from "@/components/OfflineIndicator";
import { OnboardingTour } from "@/components/OnboardingTour";
import { initGA } from './utils/analytics';
import { ConsentManager } from '@/components/consent/ConsentManager';
import Index from "./pages/Index";
import { PublicRouteSEO } from "./seo/PublicRouteSEO";
const Info = lazy(() => import("./pages/Info"));
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Success = lazy(() => import("./pages/Success"));
const Cancel = lazy(() => import("./pages/Cancel"));
const SystemDiagnostics = lazy(() => import("./pages/SystemDiagnostics"));
const TTSPolicyPage = lazy(() => import("./pages/TTSPolicyPage"));
const UserAgreement = lazy(() => import("./pages/UserAgreement"));
const SnapchatLensPage = lazy(() => import("./pages/SnapchatLensPage"));
const CustomFilters = lazy(() => import("./pages/CustomFilters"));
const SmartIDStore = lazy(() => import("./pages/SmartIDStore"));
const TagLookup = lazy(() => import("./pages/TagLookup"));
const FarmBureau = lazy(() => import("./pages/FarmBureau"));
const IdeaPlanner = lazy(() => import("./pages/IdeaPlanner"));
const Invite = lazy(() => import("./pages/Invite"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const PublicProfile = lazy(() => import("./pages/PublicProfile"));
const BreedIndex = lazy(() => import("./pages/BreedIndex"));
const BreedDetail = lazy(() => import("./pages/BreedDetail"));
const Guides = lazy(() => import("./pages/Guides"));
const UniversalComputeEngine = lazy(() => import("./pages/UniversalComputeEngine"));
const ProductTimeline = lazy(() => import("./pages/ProductTimeline"));
const Servers = lazy(() => import("./pages/Servers"));
const GuideDetail = lazy(() => import("./pages/GuideDetail"));
const Recipes = lazy(() => import("./pages/Recipes"));
const LinkPC = lazy(() => import("./pages/LinkPC"));
const LinkPCToken = lazy(() => import("./pages/LinkPCToken"));
const PCFeed = lazy(() => import("./pages/PCFeed"));
const AccountManagement = lazy(() => import("./pages/AccountManagement"));
const DeleteAccountInfo = lazy(() => import("./pages/DeleteAccountInfo"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe"));
const DevHub = lazy(() => import("./pages/devhub/DevHub"));
const DevServerConsole = lazy(() => import("./pages/devhub/ServerConsole"));
const DevMachineDesigner = lazy(() => import("./pages/devhub/MachineDesigner"));
const DevCodeGenerator = lazy(() => import("./pages/devhub/CodeGenerator"));
const DevLaserStudio = lazy(() => import("./pages/devhub/LaserStudio"));
const DevIncomeCalc = lazy(() => import("./pages/devhub/IncomeCalc"));
const DevServerHealth = lazy(() => import("./pages/devhub/ServerHealth"));
const DevKnowledgeVault = lazy(() => import("./pages/devhub/KnowledgeVault"));
const DevAgentDispatcher = lazy(() => import("./pages/devhub/AgentDispatcher"));
const DevWeldJobs = lazy(() => import("./pages/devhub/WeldJobs"));
const DevModPacker = lazy(() => import("./pages/devhub/ModPacker"));
const DevAutopilotQueue = lazy(() => import("./pages/devhub/AutopilotQueue"));
const DevAndroidBuilder = lazy(() => import("./pages/devhub/AndroidBuilder"));
const DevKeyboardBlueprint = lazy(() => import("./pages/devhub/KeyboardBlueprint"));
const DevMoneySplitCalc = lazy(() => import("./pages/devhub/MoneySplitCalc"));
const DevAetherControl = lazy(() => import("./pages/devhub/AetherControl"));
const DevAndroidAppIdeas = lazy(() => import("./pages/devhub/AndroidAppIdeas"));
const DevBuilderResources = lazy(() => import("./pages/devhub/BuilderResources"));
const DevAdNetworks = lazy(() => import("./pages/devhub/AdNetworks"));
const DevEmailTest = lazy(() => import("./pages/devhub/EmailTest"));
const DevChromeExtensionStudio = lazy(() => import("./pages/devhub/ChromeExtensionStudio"));
const DevRokuStudio = lazy(() => import("./pages/devhub/RokuStudio"));
const DevAndroidStarterExport = lazy(() => import("./pages/devhub/AndroidStarterExport"));
const DevIOSStarterExport = lazy(() => import("./pages/devhub/IOSStarterExport"));
const DevRepoSync = lazy(() => import("./pages/devhub/RepoSync"));
const DevBackendBlueprints = lazy(() => import("./pages/devhub/BackendBlueprints"));
const DevMarketingAutoPost = lazy(() => import("./pages/devhub/MarketingAutoPost"));
const DevIOSBuilder = lazy(() => import("./pages/devhub/IOSBuilder"));
const DevIOSAssetStudio = lazy(() => import("./pages/devhub/IOSAssetStudio"));
const DevSwiftCodeGenerator = lazy(() => import("./pages/devhub/SwiftCodeGenerator"));
const DevNativeRebuildPrompt = lazy(() => import("./pages/devhub/NativeRebuildPrompt"));
const DevAdMobAddonPrompt = lazy(() => import("./pages/devhub/AdMobAddonPrompt"));
const DevAndroidAgentPrompts = lazy(() => import("./pages/devhub/AndroidAgentPrompts"));
const DevIOSAppIdeas = lazy(() => import("./pages/devhub/IOSAppIdeas"));
const DevWebsiteIdeas = lazy(() => import("./pages/devhub/WebsiteIdeas"));
const DevCrossPlatformReleaseNotes = lazy(() => import("./pages/devhub/CrossPlatformReleaseNotes"));
const DevNativeAppDebugNotes = lazy(() => import("./pages/devhub/NativeAppDebugNotes"));
const DevSubscriptionIdeasAndroid = lazy(() => import("./pages/devhub/SubscriptionIdeasAndroid"));
const DevSubscriptionIdeasIOS = lazy(() => import("./pages/devhub/SubscriptionIdeasIOS"));
const DevSubscriptionIdeasWeb = lazy(() => import("./pages/devhub/SubscriptionIdeasWeb"));
const DevIOSResumePrompt = lazy(() => import("./pages/devhub/IOSResumePrompt"));
const DevBackendWiringReference = lazy(() => import("./pages/devhub/BackendWiringReference"));
const DevAlcoholRecipes = lazy(() => import("./pages/devhub/AlcoholRecipes"));
const DevUIBlueprints = lazy(() => import("./pages/devhub/UIBlueprints"));
const DevTechKnowledgeLibrary = lazy(() => import("./pages/devhub/TechKnowledgeLibrary"));
const DevAutoPromoSystem = lazy(() => import("./pages/devhub/AutoPromoSystem"));
const DevLiveCodingPrep = lazy(() => import("./pages/devhub/LiveCodingPrep"));
const DevLoanTracker = lazy(() => import("./pages/devhub/LoanTracker"));
import { ReferralCaptureMount } from "./components/growth/ReferralCaptureMount";
import { AppOpenInterstitial } from "./components/AppOpenInterstitial";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const App = () => {
  useEffect(() => {
    initGA();
    // Native Android (Kotlin) and native iOS (Swift) handle their own OAuth
    // deep links. The web bundle only runs in browsers/PWA, so no Capacitor
    // listener is needed here.
    void supabase;
  }, []);

  // Status stays reachable without the main app, sign-in, or maintenance checks.
  if (typeof window !== "undefined" && /^\/status\/?$/.test(window.location.pathname)) {
    const statusUrl = "https://cridergpt-product-status.jcrider08.chatgpt.site/";
    return (
      <main className="flex h-dvh flex-col bg-background text-foreground">
        <iframe title="CriderGPT product status" src={statusUrl} className="min-h-0 flex-1 w-full border-0" />
        <a href={statusUrl} className="border-t p-3 text-center text-sm underline">
          Open CriderGPT Status directly
        </a>
      </main>
    );
  }

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <OfflineProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <AuthProvider>
                <ReferralCaptureMount />
                <ConsentManager />
                <AppOpenInterstitial />
                <MaintenanceGuard>
                  <OfflineBanner />
                  <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
                    <Routes>
                      {/* Public routes */}
                      <Route path="/info" element={<Info />} />
                      <Route path="/auth" element={<Auth />} />
                      <Route path="/success" element={<Success />} />
                      <Route path="/cancel" element={<Cancel />} />
                      <Route path="/upgrade" element={<Navigate to="/" replace />} />
                      <Route path="/pricing" element={<Navigate to="/" replace />} />
                      
                      <Route path="/system-diagnostics" element={<SystemDiagnostics />} />
                      <Route path="/tts-policy" element={<TTSPolicyPage />} />
                      <Route path="/snapchat-lens" element={<SnapchatLensPage />} />
                      <Route path="/custom-filters" element={<CustomFilters />} />
                      <Route path="/user-agreement" element={<UserAgreement />} />
                      <Route path="/unsubscribe" element={<Unsubscribe />} />
                      <Route path="/store" element={<SmartIDStore />} />
                      <Route path="/farmbureau" element={<FarmBureau />} />
                      <Route path="/farm-bureau" element={<FarmBureau />} />
                      <Route path="/tag/:tagId" element={<TagLookup />} />
                      <Route path="/livestockID/:tagId" element={<TagLookup />} />
                      <Route path="/idea-planner" element={<IdeaPlanner />} />

                      {/* Growth: invite, leaderboard, public profile, SEO breeds */}
                      <Route path="/invite" element={<Invite />} />
                      <Route path="/leaderboard" element={<Leaderboard />} />
                      <Route path="/u/:username" element={<PublicProfile />} />
                      <Route path="/breeds" element={<BreedIndex />} />
                      <Route path="/breeds/:slug" element={<BreedDetail />} />
                      <Route path="/guides" element={<Guides />} />
                      <Route path="/universal-compute-engine" element={<UniversalComputeEngine />} />
                      <Route path="/our-story" element={<ProductTimeline />} />
                      <Route path="/servers" element={<Servers />} />
                      <Route path="/guides/:slug" element={<GuideDetail />} />
                      <Route path="/recipes" element={<Recipes />} />
                      <Route path="/link-pc" element={<LinkPC />} />
                      <Route path="/link-pc-token" element={<LinkPCToken />} />
                      <Route path="/pc-feed" element={<PCFeed />} />
                      <Route path="/account" element={<AccountManagement />} />
                      <Route path="/manage-account" element={<Navigate to="/account" replace />} />
                      <Route path="/delete-account" element={<DeleteAccountInfo />} />
                      <Route path="/privacy" element={<PrivacyPolicy />} />
                      <Route path="/privacy/:pkg" element={<PrivacyPolicy />} />
                      <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />

                      {/* Owner-locked Dev Hub */}
                      <Route path="/devhub" element={<DevHub />} />
                      <Route path="/devhub/server-console" element={<DevServerConsole />} />
                      <Route path="/devhub/server-health" element={<DevServerHealth />} />
                      <Route path="/devhub/vault" element={<DevKnowledgeVault />} />
                      <Route path="/devhub/machine-designer" element={<DevMachineDesigner />} />
                      <Route path="/devhub/code-generator" element={<DevCodeGenerator />} />
                      <Route path="/devhub/agent-dispatcher" element={<DevAgentDispatcher />} />
                      <Route path="/devhub/laser-studio" element={<DevLaserStudio />} />
                      <Route path="/devhub/income" element={<DevIncomeCalc />} />
                      <Route path="/devhub/weld-jobs" element={<DevWeldJobs />} />
                      <Route path="/devhub/mod-packer" element={<DevModPacker />} />
                      <Route path="/devhub/autopilot" element={<DevAutopilotQueue />} />
                      <Route path="/devhub/android-builder" element={<DevAndroidBuilder />} />
                      <Route path="/devhub/keyboard-blueprint" element={<DevKeyboardBlueprint />} />
                      <Route path="/devhub/money-split" element={<DevMoneySplitCalc />} />
                      <Route path="/devhub/aether" element={<DevAetherControl />} />
                      <Route path="/devhub/android-app-ideas" element={<DevAndroidAppIdeas />} />
                      <Route path="/devhub/builder-resources" element={<DevBuilderResources />} />
                      <Route path="/devhub/ad-networks" element={<DevAdNetworks />} />
                      <Route path="/devhub/backend-blueprints" element={<DevBackendBlueprints />} />
                      <Route path="/devhub/ios-builder" element={<DevIOSBuilder />} />
                      <Route path="/devhub/ios-asset-studio" element={<DevIOSAssetStudio />} />
                      <Route path="/devhub/swift-code-generator" element={<DevSwiftCodeGenerator />} />
                      
                      <Route path="/devhub/native-rebuild-prompt" element={<DevNativeRebuildPrompt />} />
                      <Route path="/devhub/admob-addon-prompt" element={<DevAdMobAddonPrompt />} />
                      <Route path="/devhub/marketing-auto-post" element={<DevMarketingAutoPost />} />
                      <Route path="/devhub/android-agent-prompts" element={<DevAndroidAgentPrompts />} />
                      <Route path="/devhub/ios-app-ideas" element={<DevIOSAppIdeas />} />
                      <Route path="/devhub/website-ideas" element={<DevWebsiteIdeas />} />
                     <Route path="/devhub/cross-platform-release-notes" element={<DevCrossPlatformReleaseNotes />} />
                    <Route path="/devhub/native-debug-notes" element={<DevNativeAppDebugNotes />} />
                    <Route path="/devhub/subscription-ideas-android" element={<DevSubscriptionIdeasAndroid />} />
                    <Route path="/devhub/subscription-ideas-ios" element={<DevSubscriptionIdeasIOS />} />
                    <Route path="/devhub/subscription-ideas-web" element={<DevSubscriptionIdeasWeb />} />
                    <Route path="/devhub/ios-resume-prompt" element={<DevIOSResumePrompt />} />
                    <Route path="/devhub/backend-wiring" element={<DevBackendWiringReference />} />
                    <Route path="/devhub/alcohol-recipes" element={<DevAlcoholRecipes />} />
                    <Route path="/devhub/ui-blueprints" element={<DevUIBlueprints />} />
                    <Route path="/devhub/tech-library" element={<DevTechKnowledgeLibrary />} />
                    <Route path="/devhub/auto-promo" element={<DevAutoPromoSystem />} />
                    <Route path="/devhub/email-test" element={<DevEmailTest />} />
                    <Route path="/devhub/chrome-extensions" element={<DevChromeExtensionStudio />} />
                    <Route path="/devhub/roku-studio" element={<DevRokuStudio />} />
                    <Route path="/devhub/android-starter" element={<DevAndroidStarterExport />} />
                    <Route path="/devhub/ios-starter" element={<DevIOSStarterExport />} />
                    <Route path="/devhub/repo-sync" element={<DevRepoSync />} />
                    <Route path="/devhub/live-coding-prep" element={<DevLiveCodingPrep />} />
                    <Route path="/devhub/loan-tracker" element={<DevLoanTracker />} />



                      {/* Home route - now public, handles guest and authenticated users */}
                      <Route path="/" element={<Index />} />
                      <Route path="/:tab" element={<Index />} />
                      
                      {/* Catch all route */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                    <PublicRouteSEO />
                  </Suspense>
                  <OnboardingTour />
                </MaintenanceGuard>
              </AuthProvider>
            </BrowserRouter>
          </TooltipProvider>
        </OfflineProvider>
      </ThemeProvider>
      </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
};

export default App;
