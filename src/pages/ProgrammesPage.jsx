import html from './ProgrammesPage.html?raw';
import StaticPage from '../components/StaticPage';

export default function ProgrammesPage() {
  const onMount = () => {
    const cards = document.querySelectorAll('[data-programme-card]');
    const panels = document.querySelectorAll('[data-programme-panel]');
    const activateCard = (activeCard) => {
      cards.forEach((card) => card.classList.toggle('lg:flex-[1.4]', card === activeCard));
      cards.forEach((card) => card.classList.toggle('lg:flex-1', card !== activeCard));
      panels.forEach((panel) => panel.classList.toggle('hidden', panel.dataset.programmePanel !== activeCard.dataset.programmeCard));
    };
    const handlers = [];
    cards.forEach((card) => {
      const mouseHandler = () => activateCard(card);
      const focusHandler = () => activateCard(card);
      const clickHandler = () => activateCard(card);
      card.addEventListener('mouseenter', mouseHandler);
      card.addEventListener('focusin', focusHandler);
      card.addEventListener('click', clickHandler);
      handlers.push([card, mouseHandler, focusHandler, clickHandler]);
    });
    return () => {
      handlers.forEach(([card, mouseHandler, focusHandler, clickHandler]) => {
        card.removeEventListener('mouseenter', mouseHandler);
        card.removeEventListener('focusin', focusHandler);
        card.removeEventListener('click', clickHandler);
      });
    };
  };
  return <StaticPage html={html} onMount={onMount} />;
}
