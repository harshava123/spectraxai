import { useMemo, useState } from 'react';
import { Container, Reveal } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { allClients, clientCategories, clientsByCategory } from '../data/clients';

const categoryTitles = {
  technology: 'Technology',
  consulting: 'Consulting',
  financial: 'Financial',
  healthcare: 'Healthcare',
  retail: 'Retail',
  other: 'Others',
};

function ClientCard({ client, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-[#ece7df] bg-[#ffffff] shadow-[0_10px_30px_-22px_rgba(40,28,12,0.45)] transition-transform hover:-translate-y-1">
        <div className={`flex h-24 items-center justify-center bg-gradient-to-br px-3 sm:h-32 sm:px-5 ${client.color}`}>
          <img
            src={client.logo}
            alt={`${client.name} logo`}
            loading="lazy"
            className="max-h-12 w-auto max-w-full object-contain sm:max-h-[4.5rem]"
          />
        </div>
        <div className="flex flex-1 items-center justify-center px-2 py-3 text-center sm:px-3 sm:py-4">
          <p className="text-xs font-semibold leading-snug text-[#1c1712] sm:text-base">{client.name}</p>
        </div>
      </article>
    </Reveal>
  );
}

function ClientGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {items.map((client, i) => (
        <ClientCard key={client.name} client={client} delay={(i % 4) * 0.05} />
      ))}
    </div>
  );
}

export default function Clients() {
  usePageTitle('Clients');
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories = useMemo(() => {
    if (activeCategory === 'all') return Object.keys(clientsByCategory);
    return [activeCategory];
  }, [activeCategory]);

  return (
    <div className="clients-page">
      <section className="clients-dots relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-14">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-[2rem] font-semibold text-[#1c1712] sm:text-5xl">Our Valued Clients</h1>
            <p className="mt-4 text-sm text-[#5c5348] sm:text-lg">
              Organisations across technology, consulting, finance, healthcare, retail and other industries trust SpectraX AI to design, build and run production systems.
            </p>
            <p className="mt-3 text-sm font-medium text-[#6b6156]">{allClients.length} client organisations</p>
          </Reveal>

          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10 sm:gap-3">
            {clientCategories.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-3 py-2 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                    active
                      ? 'bg-[#0166f4] text-[#ffffff] shadow-[0_10px_24px_-12px_rgba(1,102,244,0.7)]'
                      : 'border border-[#e4ddd2] bg-[#ffffff] text-[#1c1712] hover:border-[#0166f4]/40 hover:text-[#0166f4]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-14">
            {visibleCategories.map((categoryId) => (
              <div key={categoryId} id={categoryId} className="scroll-mt-32">
                <Reveal className="mb-6">
                  <h2 className="text-xl font-semibold text-[#1c1712] sm:text-3xl">{categoryTitles[categoryId]}</h2>
                </Reveal>
                <ClientGrid items={clientsByCategory[categoryId]} />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
