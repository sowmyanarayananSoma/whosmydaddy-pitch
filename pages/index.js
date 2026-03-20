import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { Box, Container, Typography, Grid, Link, AppBar, Toolbar } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import InstagramIcon from '@mui/icons-material/Instagram';

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const RED     = '#D63C2F';
const YELLOW  = '#FFD93D';
const ORANGE  = '#F5833A';
const TEAL    = '#2A9D8F';
const INK     = '#1A1612';
const WARM    = '#6B5E52';
const CREAM   = '#FFFCF5';
const OFFWHITE= '#FFF8EC';

// ─── SHARED ──────────────────────────────────────────────────────────────────

function SectionLabel({ children, color = RED }) {
  return (
    <Typography
      variant="caption"
      sx={{
        color,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        fontSize: '0.62rem',
        fontWeight: 600,
        display: 'block',
      }}
    >
      {children}
    </Typography>
  );
}

function SectionTitle({ children }) {
  return (
    <Typography
      variant="h2"
      sx={{
        mt: 1,
        fontSize: { xs: '2.8rem', md: '4rem' },
        fontWeight: 600,
        color: INK,
        lineHeight: 1,
      }}
    >
      {children}
    </Typography>
  );
}

function SectionHeader({ label, title, labelColor }) {
  return (
    <Box sx={{ mb: { xs: 6, md: 8 } }}>
      <SectionLabel color={labelColor}>{label}</SectionLabel>
      <SectionTitle>{title}</SectionTitle>
    </Box>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Synopsis', href: '#synopsis' },
    { label: 'Statement', href: '#statement' },
    { label: 'Visual', href: '#visual' },
    { label: 'Filmmaker', href: '#filmmaker' },
    { label: 'The Ask', href: '#ask' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: scrolled ? 'rgba(255,252,245,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? `2px solid ${YELLOW}` : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1.5, px: { xs: 3, md: 4 } }}>
        <Typography
          sx={{
            fontFamily: '"Cormorant Garamond", serif',
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: '1.1rem',
            color: RED,
          }}
        >
          Who&rsquo;s My Daddy
        </Typography>
        <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
          {links.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              underline="none"
              sx={{
                color: WARM,
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontWeight: 500,
                transition: 'color 0.2s',
                '&:hover': { color: RED },
              }}
            >
              {label}
            </Link>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  const tags = ['Short Film', '10–12 min', 'Drama', 'English & Tamil'];

  return (
    <Box
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        background: CREAM,
        overflow: 'hidden',
        pt: { xs: 10, md: 0 },
      }}
    >
      {/* Big yellow background blob */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: { xs: '-10%', md: '-5%' },
          right: { xs: '-20%', md: '-5%' },
          width: { xs: '70vw', md: '52vw' },
          height: { xs: '70vw', md: '52vw' },
          borderRadius: '50%',
          background: YELLOW,
          opacity: 0.55,
          filter: 'blur(0px)',
          zIndex: 0,
        }}
      />
      {/* Orange accent blob */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: { xs: '-8%', md: '5%' },
          left: { xs: '-15%', md: '-4%' },
          width: { xs: '50vw', md: '28vw' },
          height: { xs: '50vw', md: '28vw' },
          borderRadius: '50%',
          background: ORANGE,
          opacity: 0.3,
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 3, md: 6 } }}>
        <Grid container alignItems="center" spacing={4}>
          <Grid item xs={12} md={8}>
            {/* Token marker */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                mb: 4,
                px: 2,
                py: 0.75,
                border: `1.5px solid ${TEAL}`,
                borderRadius: '100px',
              }}
            >
              <Box
                sx={{ width: 6, height: 6, borderRadius: '50%', background: TEAL, flexShrink: 0 }}
              />
              <Typography
                sx={{
                  fontFamily: 'monospace',
                  color: TEAL,
                  fontSize: '0.6rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                }}
              >
                200,000 tokens &nbsp;·&nbsp; one purpose
              </Typography>
            </Box>

            {/* Title */}
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '4rem', sm: '5.5rem', md: '7rem' },
                lineHeight: 0.88,
                color: INK,
                fontWeight: 600,
                mb: 4,
              }}
            >
              Who&rsquo;s
              <br />
              My
              <br />
              <Box component="span" sx={{ color: RED, WebkitTextStroke: { xs: '0', md: '0' } }}>
                Daddy
              </Box>
            </Typography>

            {/* Tags row */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 5 }}>
              {tags.map((tag) => (
                <Box
                  key={tag}
                  sx={{
                    px: 2,
                    py: 0.6,
                    background: YELLOW,
                    borderRadius: '100px',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.65rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      color: INK,
                    }}
                  >
                    {tag}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Logline */}
            <Typography
              sx={{
                maxWidth: '560px',
                color: INK,
                fontSize: { xs: '1.25rem', md: '1.5rem' },
                lineHeight: 1.6,
                fontFamily: '"Cormorant Garamond", serif',
                fontStyle: 'italic',
                fontWeight: 400,
              }}
            >
              After a father leaves an AI version of himself to apologize to his estranged son, his
              daughter uses it to avoid grieving—until she must choose between the simulation and her
              real brother
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* Scroll line */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 40,
          left: { xs: '50%', md: '50%' },
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Typography sx={{ fontSize: '0.58rem', letterSpacing: '0.25em', color: WARM, opacity: 0.5, textTransform: 'uppercase' }}>
          scroll
        </Typography>
        <Box sx={{ width: '1px', height: 48, background: `linear-gradient(to bottom, ${WARM}55, transparent)` }} />
      </Box>
    </Box>
  );
}

// ─── SYNOPSIS ─────────────────────────────────────────────────────────────────

function Synopsis() {
  const paragraphs = [
    `Tanvi lives alone in Mississauga, working retail and coming home each night to talk to an iPad—her father's AI clone. She's grown dependent on it for advice and comfort, but the AI is blunt: "I'm not here for you. I have 200,000 tokens left to apologize to your brother before I'm done."`,
    `Her father created the AI with one purpose: to make amends with Tarun, the son he abandoned in India twenty years ago. When Tarun finally shows up—lured by promises of inheritance after his business collapsed—he's cold and closed off. He won't look at Tanvi, won't acknowledge their shared past, and certainly won't speak to the father he's spent two decades hating.`,
    `Their fight is devastating. Tarun reveals his lifelong resentment: she got Canada, opportunity, and their father, while he struggled alone. Tanvi admits she called him every week for two years and he never picked up. He shows no emotional opening, treating her like a stranger.`,
    `At her breaking point, Tanvi rants to the AI—but it responds with algorithmic therapy-speak. The glitch shatters her illusion: this isn't her father. She's been avoiding grief by talking to a simulation.`,
    `Desperate for a real connection with her brother, she cooks orange peel curry—Tarun's childhood favorite, a recipe only their mother knew. When he tastes it, something shifts. For the first time, his guard drops. They begin to see each other as siblings again.`,
    `Tarun agrees to sit with the AI. Tanvi waits in the next room, finally learning to let go. Three hours later, as the token count hits zero, father and son have said what needed saying. When Tarun emerges, he's quiet but at peace—and for the first time, he looks his sister in the eye.`,
  ];

  return (
    <Box
      component="section"
      id="synopsis"
      sx={{
        py: { xs: 12, md: 18 },
        background: OFFWHITE,
        borderTop: `4px solid ${YELLOW}`,
      }}
    >
      <Container maxWidth="md">
        <SectionHeader label="The Story" title="Synopsis" labelColor={ORANGE} />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {paragraphs.map((p, i) => (
            <Typography
              key={i}
              variant="body1"
              sx={{
                color: i === 0 ? INK : WARM,
                fontSize: { xs: '1rem', md: '1.05rem' },
                lineHeight: 1.9,
                fontWeight: i === 0 ? 400 : 300,
                ...(i === 0 && {
                  borderLeft: `3px solid ${ORANGE}`,
                  pl: 3,
                  fontStyle: 'italic',
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                }),
              }}
            >
              {p}
            </Typography>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

// ─── DIRECTOR'S STATEMENT ─────────────────────────────────────────────────────

function DirectorStatement() {
  return (
    <Box
      component="section"
      id="statement"
      sx={{
        py: { xs: 12, md: 18 },
        background: RED,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative circle */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '40vw',
          height: '40vw',
          borderRadius: '50%',
          border: `2px solid rgba(255,255,255,0.12)`,
          pointerEvents: 'none',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: '-15%',
          left: '-8%',
          width: '28vw',
          height: '28vw',
          borderRadius: '50%',
          border: `2px solid rgba(255,255,255,0.08)`,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ mb: { xs: 6, md: 8 } }}>
          <SectionLabel color="rgba(255,255,255,0.6)">From the Director</SectionLabel>
          <Typography
            variant="h2"
            sx={{ mt: 1, fontSize: { xs: '2.8rem', md: '4rem' }, fontWeight: 600, color: '#fff', lineHeight: 1 }}
          >
            Director&rsquo;s Statement
          </Typography>
        </Box>

        {/* Pull quote */}
        <Box sx={{ mb: 8 }}>
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: { xs: '1.65rem', md: '2.2rem' },
              fontWeight: 400,
              fontStyle: 'italic',
              color: YELLOW,
              lineHeight: 1.4,
            }}
          >
            &ldquo;AI can offer closure to those who need it—but it can also become a tool for avoidance,
            allowing us to cling to simulations instead of processing real loss.&rdquo;
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {[
            `Who's My Daddy is my meditation on how AI is changing the way we grieve. Like every technology, it has two sides: while AI can offer closure to those who need it, it can also become a tool for avoidance—allowing us to cling to simulations instead of processing real loss.`,
            `Through Tanvi, the devoted daughter, I wanted to explore what happens when we use technology to keep someone "alive" instead of accepting they're gone. Through Tarun, the estranged son, I wanted to ask: can a conversation with a simulation provide real healing, even if it's not real?`,
            `The film doesn't take a position on whether AI grief technology is good or bad. Instead, it asks: what do we gain—and what do we lose—when we can choose to never fully let go?`,
          ].map((para, i) => (
            <Typography
              key={i}
              variant="body1"
              sx={{ color: 'rgba(255,255,255,0.75)', fontSize: { xs: '1rem', md: '1.05rem' }, lineHeight: 1.9, fontWeight: 300 }}
            >
              {para}
            </Typography>
          ))}
        </Box>

        <Box sx={{ mt: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 36, height: '2px', background: YELLOW }} />
          <Typography
            sx={{
              color: YELLOW,
              fontFamily: '"Cormorant Garamond", serif',
              fontStyle: 'italic',
              fontSize: '1.05rem',
            }}
          >
            Soma Narayanan, Writer &amp; Director
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

// ─── VISUAL APPROACH ──────────────────────────────────────────────────────────

function VisualApproach() {
  const palette = [
    { name: 'Deep Night', hex: '#0A090E', desc: 'Isolation, 2am apartment' },
    { name: 'Warm Saffron', hex: '#E8924A', desc: 'Memory, heat, orange peel' },
    { name: 'Terracotta', hex: '#C25B45', desc: 'Grief, urgency, old wounds' },
    { name: 'Interface Blue', hex: '#5B7FA6', desc: 'The AI, cold screen glow' },
    { name: 'Warm Cream', hex: '#F0E6D0', desc: 'Human warmth, reconciliation' },
  ];

  return (
    <Box
      component="section"
      id="visual"
      sx={{
        py: { xs: 12, md: 18 },
        background: CREAM,
        borderTop: `4px solid ${ORANGE}`,
      }}
    >
      <Container maxWidth="md">
        <SectionHeader label="Aesthetic" title="Visual Approach" labelColor={RED} />

        <Grid container spacing={{ xs: 6, md: 8 }}>
          <Grid item xs={12} md={6}>
            {[
              `The film lives in domestic spaces made uncanny by technology—warm kitchen light against the cold glow of a screen. Mississauga apartments where grief has been converted into a daily habit, a ritual check-in with something that isn't quite human.`,
              `Handheld intimacy. Close on faces. The camera earns its distance—staying wide when characters are strangers, moving in only once trust has been built. The moment Tarun tastes the curry is the first time we see both siblings in the same frame.`,
              `The AI sequences are lit differently: colder, flatter, more deliberate. Not dystopian—just clearly not alive. The contrast between these scenes and the warm chaos of the kitchen makes the emotional stakes physical.`,
            ].map((para, i) => (
              <Typography
                key={i}
                variant="body1"
                sx={{ color: WARM, lineHeight: 1.9, mb: i < 2 ? 3 : 0, fontWeight: 300, fontSize: { xs: '1rem', md: '1.05rem' } }}
              >
                {para}
              </Typography>
            ))}
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="caption"
              sx={{ color: WARM, letterSpacing: '0.18em', textTransform: 'uppercase', fontSize: '0.62rem', display: 'block', mb: 2.5 }}
            >
              Film Colour Palette
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {palette.map(({ name, hex, desc }) => (
                <Box key={name} sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '6px',
                      background: hex,
                      border: '1px solid rgba(0,0,0,0.08)',
                      flexShrink: 0,
                    }}
                  />
                  <Box>
                    <Typography sx={{ color: INK, fontSize: '0.82rem', fontWeight: 500, lineHeight: 1.3 }}>
                      {name}
                    </Typography>
                    <Typography sx={{ color: WARM, fontSize: '0.68rem', lineHeight: 1.4 }}>
                      {desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// ─── FILMMAKER ────────────────────────────────────────────────────────────────

function Filmmaker() {
  return (
    <Box
      component="section"
      id="filmmaker"
      sx={{
        py: { xs: 12, md: 18 },
        background: YELLOW,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative circle */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: '-20%',
          right: '-8%',
          width: '35vw',
          height: '35vw',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.25)',
          pointerEvents: 'none',
        }}
      />
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ mb: { xs: 6, md: 8 } }}>
          <SectionLabel color={RED}>Behind the Film</SectionLabel>
          <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.8rem', md: '4rem' }, fontWeight: 600, color: INK, lineHeight: 1 }}>
            The Filmmaker
          </Typography>
        </Box>

        <Grid container spacing={6} alignItems="flex-start">
          <Grid item xs={12} md={3}>
            <Box
              component="img"
              src="/soma.jpg"
              alt="Soma Narayanan"
              sx={{
                width: { xs: 110, md: '100%' },
                maxWidth: 200,
                aspectRatio: '2/3',
                objectFit: 'cover',
                objectPosition: 'center top',
                borderRadius: '8px',
                border: `2px solid ${RED}`,
                display: 'block',
              }}
            />
          </Grid>

          <Grid item xs={12} md={9}>
            <Typography variant="h4" sx={{ fontSize: '1.7rem', fontWeight: 500, color: INK, mb: 0.5 }}>
              Soma Narayanan
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: RED, letterSpacing: '0.18em', textTransform: 'uppercase', fontSize: '0.62rem', fontWeight: 600 }}
            >
              Actor · Writer · Director
            </Typography>

            <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Typography variant="body1" sx={{ color: INK, lineHeight: 1.9, fontWeight: 300, fontSize: { xs: '1rem', md: '1.05rem' } }}>
                Soma is an actor trained in the Meisner technique for both screen and stage. He is drawn to
                characters with profound flaws who undergo transformation—journeys that shift not just the
                character, but the actor embodying them. He believes listening is the superpower of an actor.
              </Typography>
              <Typography variant="body1" sx={{ color: INK, lineHeight: 1.9, fontWeight: 300, fontSize: { xs: '1rem', md: '1.05rem' } }}>
                As a writer, Soma gravitates toward stories of identity, migration, and the quiet mysteries
                that shape who we are, exploring the spaces between realism and the unseen. His work reflects
                a deep curiosity about what connects us, heals us, and makes us human.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// ─── THE ASK ──────────────────────────────────────────────────────────────────

function TheAsk() {
  const lineItems = [
    { label: 'Production & Crew', amount: '$2,000' },
    { label: 'Equipment & Locations', amount: '$1,500' },
    { label: 'Post-Production', amount: '$1,500' },
    { label: 'Music & Sound Design', amount: '$700' },
    { label: 'Contingency & Misc.', amount: '$300' },
  ];

  return (
    <Box
      component="section"
      id="ask"
      sx={{
        py: { xs: 12, md: 18 },
        background: OFFWHITE,
        borderTop: `4px solid ${RED}`,
      }}
    >
      <Container maxWidth="md">
        <SectionHeader label="Support" title="The Ask" labelColor={ORANGE} />

        <Grid container spacing={6} alignItems="flex-start">
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                p: 4,
                background: YELLOW,
                borderRadius: '8px',
                border: `2px solid ${INK}`,
              }}
            >
              <Typography sx={{ color: INK, letterSpacing: '0.18em', textTransform: 'uppercase', fontSize: '0.62rem', fontWeight: 600 }}>
                Total Budget
              </Typography>
              <Typography
                sx={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: '5rem',
                  fontWeight: 600,
                  color: RED,
                  lineHeight: 1,
                  mt: 0.5,
                }}
              >
                $6,000
              </Typography>
              <Typography sx={{ color: INK, mt: 1.5, fontSize: '0.85rem', lineHeight: 1.65 }}>
                A lean, purposeful budget built for a single-location drama with a small, dedicated crew.
                Every dollar is on screen.
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={7}>
            <Box>
              {lineItems.map(({ label, amount }) => (
                <Box
                  key={label}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    py: 2,
                    borderBottom: `1px solid rgba(26,22,18,0.1)`,
                  }}
                >
                  <Typography sx={{ color: WARM, fontSize: '0.9rem' }}>{label}</Typography>
                  <Typography
                    sx={{ color: INK, fontFamily: '"Cormorant Garamond", serif', fontSize: '1.15rem', fontWeight: 500 }}
                  >
                    {amount}
                  </Typography>
                </Box>
              ))}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  pt: 2.5,
                  borderTop: `2px solid ${INK}`,
                  mt: 0.5,
                }}
              >
                <Typography sx={{ color: INK, fontSize: '0.9rem', fontWeight: 600 }}>Total</Typography>
                <Typography
                  sx={{ color: RED, fontFamily: '"Cormorant Garamond", serif', fontSize: '1.4rem', fontWeight: 600 }}
                >
                  $6,000
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <Box
      component="section"
      id="contact"
      sx={{
        py: { xs: 12, md: 18 },
        background: INK,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blob */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: RED,
          opacity: 0.15,
          pointerEvents: 'none',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: '35vw',
          height: '35vw',
          borderRadius: '50%',
          background: YELLOW,
          opacity: 0.1,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ mb: { xs: 6, md: 8 } }}>
          <SectionLabel color={YELLOW}>Get in Touch</SectionLabel>
          <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.8rem', md: '4rem' }, fontWeight: 600, color: '#fff', lineHeight: 1 }}>
            Let&rsquo;s Talk
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Link
            href="mailto:somassn@gmail.com"
            underline="none"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 2,
              color: 'rgba(255,255,255,0.6)',
              transition: 'color 0.2s',
              width: 'fit-content',
              '&:hover': { color: YELLOW },
            }}
          >
            <EmailIcon sx={{ fontSize: '1.1rem' }} />
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.4rem' }}>
              somassn@gmail.com
            </Typography>
          </Link>

          <Link
            href="https://instagram.com/soma_narayanan"
            target="_blank"
            rel="noopener noreferrer"
            underline="none"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 2,
              color: 'rgba(255,255,255,0.6)',
              transition: 'color 0.2s',
              width: 'fit-content',
              '&:hover': { color: YELLOW },
            }}
          >
            <InstagramIcon sx={{ fontSize: '1.1rem' }} />
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.4rem' }}>
              @soma_narayanan
            </Typography>
          </Link>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: { xs: 14, md: 20 },
            pt: 4,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              fontStyle: 'italic',
              color: 'rgba(255,255,255,0.2)',
              fontSize: '0.95rem',
            }}
          >
            Who&rsquo;s My Daddy &nbsp;·&nbsp; Short Film &nbsp;·&nbsp; 2025
          </Typography>
          <Typography
            sx={{
              fontFamily: 'monospace',
              color: 'rgba(42,157,143,0.3)',
              fontSize: '0.58rem',
              letterSpacing: '0.2em',
            }}
          >
            TOKEN COUNT: 000000
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Head>
        <title>Who&rsquo;s My Daddy — Short Film Pitch</title>
        <meta
          name="description"
          content="A short film about grief, AI, and the family you find when a simulation runs out of tokens. Written and directed by Soma Narayanan."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Nav />
      <main>
        <Hero />
        <Synopsis />
        <DirectorStatement />
        <VisualApproach />
        <Filmmaker />
        <TheAsk />
        <Contact />
      </main>
    </>
  );
}
