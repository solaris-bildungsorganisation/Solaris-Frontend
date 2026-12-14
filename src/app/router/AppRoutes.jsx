import { BrowserRouter, useInRouterContext } from 'react-router-dom';
import { RouteTree } from './RouteTree';
import '../../features/not-found/not-found.css';

/** Application router wrapper using BrowserRouter (unless already inside a Router). */
function AppRoutes() {
  const inRouter = useInRouterContext();

  if (inRouter) {
    return <RouteTree />;
  }

  return (
    <BrowserRouter>
      <RouteTree />
    </BrowserRouter>
  );
}

export default AppRoutes;
