import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Header, type RouteKey } from './components/Header';
import { Footer } from './components/Footer';
import { OverviewPage } from './pages/OverviewPage';
import { ResearchPage } from './pages/ResearchPage';
import { MuseumPage } from './pages/MuseumPage';
import { MembersPage } from './pages/MembersPage';
import { IdentityGalleryPage } from './pages/IdentityGalleryPage';
import { GovernancePage } from './pages/GovernancePage';
import { PresentationDeck } from './components/PresentationDeck';
import { teamMembers } from './data/teamData';
import { runViewTransition, type ViewTransitionDirection } from './hooks/useMotion';

interface ParsedLocation {
  route: RouteKey;
  memberId?: string;
}

const SLUG_TO_ROUTE: Record<string, RouteKey> = {
  '': 'overview',
  'tong-quan': 'overview',
  'nghien-cuu': 'research',
  'bao-tang': 'museum',
  'thanh-vien': 'members',
  'nhan-dien': 'identity',
  'quan-tri': 'governance',
};

const ROUTE_TO_SLUG: Record<RouteKey, string> = {
  overview: '',
  research: 'nghien-cuu',
  museum: 'bao-tang',
  members: 'thanh-vien',
  identity: 'nhan-dien',
  governance: 'quan-tri',
};

const ROUTE_ORDER: Record<RouteKey, number> = {
  overview: 0,
  research: 1,
  museum: 2,
  members: 3,
  identity: 4,
  governance: 5,
};

const MEMBER_ORDER: Record<string, number> = Object.fromEntries(
  teamMembers.map((member) => [member.id, member.order])
);

function parseHash(hash: string): ParsedLocation {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { route: 'overview' };
  const parts = cleaned.split('/');
  const route = SLUG_TO_ROUTE[parts[0]] || 'overview';
  const memberId = route === 'members' && parts[1] ? parts[1] : undefined;
  return { route, memberId };
}

function getTransitionDirection(
  prev: ParsedLocation,
  next: ParsedLocation
): ViewTransitionDirection {
  if (prev.route !== next.route) {
    return ROUTE_ORDER[next.route] >= ROUTE_ORDER[prev.route] ? 'forward' : 'back';
  }

  if (prev.route === 'members' && next.route === 'members') {
    if (!prev.memberId && next.memberId) return 'forward';
    if (prev.memberId && !next.memberId) return 'back';
    if (prev.memberId && next.memberId && prev.memberId !== next.memberId) {
      const prevOrder = MEMBER_ORDER[prev.memberId] ?? 0;
      const nextOrder = MEMBER_ORDER[next.memberId] ?? 0;
      return nextOrder >= prevOrder ? 'forward' : 'back';
    }
  }

  return 'neutral';
}

export const App: React.FC = () => {
  const [loc, setLoc] = useState<ParsedLocation>(() => parseHash(window.location.hash));
  const [presentationOpen, setPresentationOpen] = useState(false);

  const locRef = useRef<ParsedLocation>(loc);
  const lastAppliedHashRef = useRef<string | null>(null);

  useEffect(() => {
    locRef.current = loc;
  }, [loc]);

  useEffect(() => {
    const onHashChange = () => {
      const normalizedHash = window.location.hash || '#/';
      if (lastAppliedHashRef.current === normalizedHash) {
        lastAppliedHashRef.current = null;
        return;
      }
      lastAppliedHashRef.current = null;

      const next = parseHash(window.location.hash);
      const direction = getTransitionDirection(locRef.current, next);
      runViewTransition(() => {
        setLoc(next);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, direction);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)
      ) {
        return;
      }
      if ((e.key === 'p' || e.key === 'P') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        setPresentationOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((route: RouteKey, memberId?: string) => {
    const baseSlug = ROUTE_TO_SLUG[route];
    const nextHash =
      route === 'members' && memberId
        ? `#/${baseSlug}/${memberId}`
        : baseSlug
          ? `#/${baseSlug}`
          : '#/';

    const currentNormalized = window.location.hash || '#/';
    const isSameLocation =
      currentNormalized === nextHash &&
      locRef.current.route === route &&
      locRef.current.memberId === memberId;

    if (isSameLocation) {
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }

    const nextLoc: ParsedLocation = { route, memberId };
    const direction = getTransitionDirection(locRef.current, nextLoc);

    lastAppliedHashRef.current = nextHash;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }

    runViewTransition(() => {
      setLoc(nextLoc);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, direction);
  }, []);

  const handleSelectMember = useCallback(
    (memberId?: string) => {
      navigate('members', memberId);
    },
    [navigate]
  );

  return (
    <>
      <Header
        activeRoute={loc.route}
        onNavigate={navigate}
        onOpenPresentation={() => setPresentationOpen(true)}
      />

      <main className="page-main" id="main-content">
        {loc.route === 'overview' && (
          <OverviewPage
            onNavigate={navigate}
            onOpenPresentation={() => setPresentationOpen(true)}
          />
        )}
        {loc.route === 'research' && <ResearchPage onNavigate={navigate} />}
        {loc.route === 'museum' && <MuseumPage />}
        {loc.route === 'members' && (
          <MembersPage
            selectedMemberId={loc.memberId}
            onSelectMember={handleSelectMember}
            onNavigate={navigate}
          />
        )}
        {loc.route === 'identity' && <IdentityGalleryPage />}
        {loc.route === 'governance' && <GovernancePage />}
      </main>

      <Footer
        activeRoute={loc.route}
        onNavigate={(r) => navigate(r)}
        onOpenPresentation={() => setPresentationOpen(true)}
      />

      {presentationOpen && (
        <PresentationDeck
          onClose={() => setPresentationOpen(false)}
          onJumpToRoute={(r) => navigate(r)}
        />
      )}
    </>
  );
};
