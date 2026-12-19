import html from './HomePage.html?raw';
import StaticPage from '../components/StaticPage';

export default function HomePage() {
  return <StaticPage html={html} />;
}
