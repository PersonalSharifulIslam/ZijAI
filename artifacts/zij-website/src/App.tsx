import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';

// Layout
import { Layout } from '@/components/layout';
import NotFound from '@/pages/not-found';

// Pages
import Home from '@/pages/home';
import About from '@/pages/about';
import Mission from '@/pages/mission';
import Ethics from '@/pages/ethics';
import Products from '@/pages/products/index';
import ZijAI from '@/pages/products/zij-ai';
import ZijVoice from '@/pages/products/zij-voice';
import ZijGuardian from '@/pages/products/zij-guardian';
import ZijKey from '@/pages/products/zij-key';
import Features from '@/pages/features';
import WhyZij from '@/pages/why-zij';
import Technology from '@/pages/technology';
import Founder from '@/pages/founder';
import Contact from '@/pages/contact';
import Privacy from '@/pages/privacy';
import Terms from '@/pages/terms';

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/mission" component={Mission} />
        <Route path="/ethics" component={Ethics} />
        <Route path="/products" component={Products} />
        <Route path="/products/zij-ai" component={ZijAI} />
        <Route path="/products/zij-voice" component={ZijVoice} />
        <Route path="/products/zij-guardian" component={ZijGuardian} />
        <Route path="/products/zij-key" component={ZijKey} />
        <Route path="/features" component={Features} />
        <Route path="/why-zij" component={WhyZij} />
        <Route path="/technology" component={Technology} />
        <Route path="/founder" component={Founder} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
