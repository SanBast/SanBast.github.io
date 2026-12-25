import { useState } from 'react';
import { ChevronUp, Code, FileText, Github, GraduationCap, Globe, Linkedin, Mail, Quote } from 'lucide-react';
import teaserBreast from './assets/teaser-breast.jpg';
import teaserCondition from './assets/teaser-condition.jpg';
import teaserGrace from './assets/teaser-grace.jpg';
import teaserHypermm from './assets/teaser-hypermm.jpg';
import teaserMid from './assets/teaser-mid.jpg';
import teaserNnqc from './assets/teaser-nnqc.jpg';
import teaserSensors from './assets/teaser-sensors.jpg';
import teaserVascular from './assets/teaser-vascular.jpg';
import teaserVesselverse from './assets/teaser-vesselverse.jpg';
import logoAlexa from './assets/logos/alexa.svg';
import logoAmazonShipping from './assets/logos/amazon-shipping.svg';
import logoEurecom from './assets/logos/eurecom.svg';
import logoKcl from './assets/logos/kcl.svg';
import logoPolito from './assets/logos/polito.svg';
import logoSheffield from './assets/logos/sheffield.svg';
import logoSorbonne from './assets/logos/sorbonne.svg';

const EMAIL = 'marcianovincenzomv@gmail.com';
const CV_URL = '/Vincenzo-Marciano-CV.pdf';
const SCHOLAR = 'https://scholar.google.com/citations?user=Ga_uQ98AAAAJ';
const ME = 'V. Marcianò';

const logos: { name: string; src: string; height?: number }[] = [
  { name: 'Politecnico di Torino', src: logoPolito, height: 72 },
  { name: 'Amazon Shipping', src: logoAmazonShipping, height: 36 },
  { name: 'University of Sheffield', src: logoSheffield, height: 72 },
  { name: 'EURECOM', src: logoEurecom },
  { name: 'Sorbonne Université', src: logoSorbonne },
  { name: "King's College London", src: logoKcl },
  { name: 'Amazon Alexa', src: logoAlexa, height: 48 },
];

type NewsItem = { date: string; text: React.ReactNode; emoji?: string };

const news: NewsItem[] = [
  {
    date: 'Nov 2026',
    text: (
      <>
        I joined <a href="https://synaptiq.io/">Synaptiq.io</a> as a Research Engineer.
      </>
    ),
  },
  {
    date: 'Oct 2026',
    emoji: '🎉',
    text: (
      <>
        <b>GRACE</b>, our retrieval-augmented correction framework for generalist medical image segmentation, was
        accepted at <b>Transactions on Machine Learning Research (TMLR)</b>! Code is available{' '}
        <a href="https://github.com/robustml-eurecom/grace">here</a>.
      </>
    ),
  },
  {
    date: 'Sep 2026',
    emoji: '🎓',
    text: (
      <>
        I successfully defended my PhD thesis, <em>Representation Learning for Medical Image Segmentation
        Quality</em>, at Sorbonne Université / EURECOM. Many thanks to my jury:{' '}
        <a href="https://www.imperial.ac.uk/people/w.bai">Wenjia Bai</a>,{' '}
        <a href="https://people.compute.dtu.dk/afhar/">Aasa Feragen</a>,{' '}
        <a href="https://bernhard-kainz.com/">Bernhard Kainz</a> and{' '}
        <a href="https://eferrante.github.io/">Enzo Ferrante</a>.
      </>
    ),
  },
  {
    date: 'Sep 2026',
    emoji: '🎉',
    text: (
      <>
        <a href="https://arxiv.org/abs/2610.17354">MID</a>, our reference-free metric for evaluating medical image segmentation, was accepted at{' '}
        <a href="https://neurips.cc"><b>NeurIPS 2026</b></a>!
      </>
    ),
  },
  {
    date: 'Jul 2026',
    emoji: '🎉',
    text: (
      <>
        <a href="https://robustml-eurecom.github.io/nnQC/">nnQC</a>, our diffusion-based quality control framework
        for medical image segmentation, was accepted at <b>IEEE Transactions on Medical Imaging (TMI)</b>!
      </>
    ),
  },
  {
    date: 'Jun 2026',
    text: (
      <>
        I joined <a href="https://www.amazon.science/tag/alexa">Amazon Alexa AI</a> in Turin as an Applied
        Scientist II Intern, working on agentic LLM routing under non-stationarity.
      </>
    ),
  },
  {
    date: 'May 2026',
    emoji: '🎉',
    text: (
      <>
        Our paper on biological pretraining for vascular graph extraction was accepted at <b>MICCAI 2026</b>. Check out
        the <a href="https://github.com/erc-caravel/Vascular-Graph-Extraction">code</a>.
      </>
    ),
  },
  {
    date: 'Feb 2026',
    text: (
      <>
        My second talk at the World AI Cannes Festival (WAICF 2026), again on AI for quality control in
        medical imaging.
      </>
    ),
  },
  {
    date: 'Jan 2026',
    text: (
      <>
        I joined <a href="https://rulen.ai/">Rulen</a> as a Data &amp; Research Scientist, building agentic
        retrieval tools over 1.2M legal documents.
      </>
    ),
  },
  {
    date: 'Oct 2025',
    text: "Public demo of our AI research for medical imaging at the Fête de la Science in Antibes.",
  },
  {
    date: 'Sep 2025',
    text: (
      <>
        Our work on{' '}
        <a href="https://hal.science/hal-05251649v1/file/publi-8347.pdf">
          divergence-aware training for breast tumor segmentation
        </a>{' '}
        received the Best Paper Award at the Deep Breast Workshop, MICCAI 2025.
      </>
    ),
  },
  {
    date: 'Feb 2025',
    text: (
      <>
        My first talk at the World AI Cannes Festival (WAICF 2025), on AI for quality control in medical
        imaging.
      </>
    ),
  },
  {
    date: 'Oct 2024',
    text: (
      <>
        <a href="https://arxiv.org/abs/2407.20768">HyperMM</a> received the Best Presentation Award at the MMMI
        Workshop, MICCAI 2024.
      </>
    ),
  },
  {
    date: 'Mar 2024',
    emoji: '🎉',
    text: (
      <>
        Our paper on discriminating indoor and outdoor environments from magnetic field data was accepted at{' '}
        <b>IEEE Sensors Journal</b>.
      </>
    ),
  },
  {
    date: 'Sep 2023',
    text: (
      <>
        I started my PhD at Sorbonne Université and EURECOM with funding from{' '}
        <a href="https://3ia.univ-cotedazur.eu/">3IA Côte d'Azur</a>, jointly with King's College London,
        directed by <a href="https://zuluaga.eurecom.io/">Prof. Maria A. Zuluaga</a>, co-directed by{' '}
        <a href="https://scholar.google.com/citations?user=SMvz9eEAAAAJ&hl=en">Prof. Sébastien Ourselin</a> and
        co-supervised by <a href="https://www.kcl.ac.uk/people/michela-antonelli">Dr. Michela Antonelli</a>.
      </>
    ),
  },
  {
    date: 'Dec 2022',
    emoji: '🎓',
    text: 'I obtained my MSc in Data Science and Engineering from Politecnico di Torino.',
  },
  {
    date: 'Sep 2022',
    text: (
      <>
        I joined <a href="https://amazon.jobs/content/de/teams/transportation-shipping-logistics">Amazon Transportation Services (ATS)</a> in Barcelona as an Applied Scientist I
        Intern.
      </>
    ),
  },
];

// News grouped by year (news is already newest first).
const newsByYear = news.reduce<[string, NewsItem[]][]>((groups, item) => {
  const year = item.date.split(' ')[1];
  const last = groups[groups.length - 1];
  if (last && last[0] === year) last[1].push(item);
  else groups.push([year, [item]]);
  return groups;
}, []);

type Pub = {
  key: string;
  short: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  kind: 'inproceedings' | 'article' | 'misc';
  award?: string;
  teaser?: string;
  paper?: string;
  project?: string;
  code?: string;
};

const publications: Pub[] = [
  {
    key: 'Marciano2026GRACE',
    short: 'GRACE',
    title: 'Retrieval-Augmented Correction for Generalist Medical Image Segmentation',
    authors: [ME, 'X. Zhang', 'M. Antonelli', 'S. Ourselin', 'M. A. Zuluaga'],
    venue: 'Transactions on Machine Learning Research (TMLR)',
    year: 2026,
    kind: 'article',
    teaser: teaserGrace,
    code: 'https://github.com/robustml-eurecom/grace',
  },
  {
    key: 'Marciano2026MID',
    short: 'MID',
    title: 'MID: Mask-Image Distributional Divergence for Evaluating Medical Image Segmentation',
    authors: [ME, 'X. Zhang', 'G. Guglielmo', 'M. Antonelli', 'S. Ourselin', 'M. A. Zuluaga'],
    venue: 'Conference on Neural Information Processing Systems (NeurIPS)',
    year: 2026,
    kind: 'inproceedings',
    teaser: teaserMid,
    paper: 'https://arxiv.org/abs/2610.17354',
    code: 'https://github.com/erc-caravel/pytorch-mid',
  },
  {
    key: 'Marciano2026nnQC',
    short: 'nnQC',
    title: 'Diffusion-Based Quality Control of Medical Image Segmentations across Organs',
    authors: [
      ME,
      'H. Chaptoukaev',
      'V. Fernandez',
      'M. J. Cardoso',
      'S. Ourselin',
      'M. Antonelli',
      'M. A. Zuluaga',
    ],
    venue: 'IEEE Transactions on Medical Imaging (TMI)',
    year: 2026,
    kind: 'article',
    teaser: teaserNnqc,
    paper: 'https://arxiv.org/abs/2511.09588',
    project: 'https://robustml-eurecom.github.io/nnQC/',
    code: 'https://github.com/robustml-eurecom/nnQC',
  },
  {
    key: 'Scavone2026Structural',
    short: 'Vascular graphs',
    title: 'Structural Congruence Matters: Biological Pretraining for Vascular Graph Extraction',
    authors: ['A. Scavone', 'L. Borrego', ME, 'C. Mata', 'B. Giraldo', 'J. Munuera', 'M. A. Zuluaga'],
    venue: 'Medical Image Computing and Computer Assisted Intervention (MICCAI)',
    year: 2026,
    kind: 'inproceedings',
    teaser: teaserVascular,
    paper: 'https://www.eurecom.fr/fr/publication/8765',
    code: 'https://github.com/erc-caravel/Vascular-Graph-Extraction',
  },
  {
    key: 'Viglino2026Condition',
    short: 'Missing modalities',
    title: "Condition, Don't Impute: Missing-Aware Conditioning for Incomplete Multimodal Healthcare Data",
    authors: ['M. Viglino', 'N. V. Barrera', 'H. Chaptoukaev', 'M. A. Zuluaga', ME],
    venue: 'Preprint',
    year: 2026,
    kind: 'misc',
    teaser: teaserCondition,
  },
  {
    key: 'Falcetta2025VesselVerse',
    short: 'VesselVerse',
    title: 'VesselVerse: A Dataset and Collaborative Framework for Vessel Annotation',
    authors: ['D. Falcetta', ME, 'K. Yang', 'J. Cleary', 'L. Legris', 'M. D. Rizzaro', 'I. Pitsiorlas', 'et al.'],
    venue: 'Medical Image Computing and Computer Assisted Intervention (MICCAI)',
    year: 2025,
    kind: 'inproceedings',
    teaser: teaserVesselverse,
    paper: 'https://papers.miccai.org/miccai-2025/1004-Paper0087.html',
    project: 'https://i-vesseg.github.io/vesselverse/',
    code: 'https://github.com/robustml-eurecom/VesselVerse-Framework',
  },
  {
    key: 'Poeta2025Divergence',
    short: 'Fair seg.',
    title: 'Divergence-Aware Training with Automatic Subgroup Mitigation for Breast Tumor Segmentation',
    authors: [
      'E. Poeta',
      'L. Vargas',
      'D. Falcetta',
      ME,
      'E. Pastor',
      'T. Cerquitelli',
      'E. Baralis',
      'M. A. Zuluaga',
    ],
    venue: 'Deep Breast Workshop, MICCAI',
    year: 2025,
    kind: 'inproceedings',
    award: 'Best Paper Award',
    teaser: teaserBreast,
    paper: 'https://hal.science/hal-05251649v1/file/publi-8347.pdf',
  },
  {
    key: 'Chaptoukaev2024HyperMM',
    short: 'HyperMM',
    title: 'HyperMM: Robust Multimodal Learning with Varying-sized Inputs',
    authors: ['H. Chaptoukaev', ME, 'F. Galati', 'M. A. Zuluaga'],
    venue: 'MMMI Workshop, MICCAI',
    year: 2024,
    kind: 'inproceedings',
    award: 'Best Presentation Award',
    teaser: teaserHypermm,
    paper: 'https://arxiv.org/abs/2407.20768',
    code: 'https://github.com/robustml-eurecom/hyperMM',
  },
  {
    key: 'Marciano2024Indoor',
    short: 'Indoor / outdoor',
    title:
      'Discriminating Between Indoor and Outdoor Environments During Daily Living Activities Using Local Magnetic Field Characteristics and Machine Learning Techniques',
    authors: [
      ME,
      'A. Cereatti',
      'S. Bertuletti',
      'T. Bonci',
      'L. Alcock',
      'E. Gazit',
      'N. Ireson',
      'et al.',
    ],
    venue: 'IEEE Sensors Journal',
    year: 2024,
    kind: 'article',
    teaser: teaserSensors,
    paper: 'https://ieeexplore.ieee.org/abstract/document/10753431',
  },
];

const toBibtex = (pub: Pub) => {
  const authors = pub.authors.filter((a) => a !== 'et al.').join(' and ') + (pub.authors.includes('et al.') ? ' and others' : '');
  const venueField = pub.kind === 'article' ? 'journal' : pub.kind === 'inproceedings' ? 'booktitle' : 'note';
  return `@${pub.kind}{${pub.key},
  title={${pub.title}},
  author={${authors}},
  ${venueField}={${pub.venue}},
  year={${pub.year}}
}`;
};

const Publication = ({ pub }: { pub: Pub }) => {
  const [showBib, setShowBib] = useState(false);

  return (
    <li className="pub">
      {pub.teaser ? (
        <img className="teaser" src={pub.teaser} alt="" />
      ) : (
        <div className="teaser teaser-text" aria-hidden="true">
          {pub.short}
        </div>
      )}
      <div className="pub-body">
        <span className="p-title">{pub.title}</span>
        <br />
        <span className="p-authors">
          {pub.authors.map((author, i) => (
            <span key={author}>
              {author === ME ? <b>{author}</b> : author}
              {i < pub.authors.length - 1 && ', '}
            </span>
          ))}
        </span>
        <br />
        <span className="p-conference">
          {pub.venue}, {pub.year}.
        </span>
        {pub.award && (
          <>
            <br />
            <span className="badge">{pub.award}</span>
          </>
        )}
        <div className="p-links">
          {pub.paper && (
            <a href={pub.paper}>
              <FileText size={15} /> Paper
            </a>
          )}
          <button type="button" className="link-button" onClick={() => setShowBib((v) => !v)} aria-expanded={showBib}>
            <Quote size={15} /> BibTeX
          </button>
          {pub.project && (
            <a href={pub.project}>
              <Globe size={15} /> Project
            </a>
          )}
          {pub.code && (
            <a href={pub.code}>
              <Code size={15} /> Code
            </a>
          )}
        </div>
        {showBib && <pre className="p-bibtex">{toBibtex(pub)}</pre>}
      </div>
    </li>
  );
};

const App = () => {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <>
      <div className="bio-band" id="top">
        <header className="container bio">
          {hasPhoto ? (
            <img className="profile" src="/photo.jpg" alt="Portrait of Vincenzo Marcianò" onError={() => setHasPhoto(false)} />
          ) : (
            <div className="profile profile-fallback" aria-hidden="true">
              VM
            </div>
          )}
          <div className="bio-text">
            <h1>Vincenzo Marcianò</h1>
            <p>
              I started as a Research Engineer at <a href="https://synaptiq.io/">Synaptiq.io</a> in November 2026. I'm an
              Applied Scientist II Intern at <a href="https://www.amazon.science/tag/alexa">Amazon Alexa AI</a>{' '}
              in Turin, working on agentic LLM routing under non-stationarity and adversarial shift. I obtained my PhD
              in Artificial Intelligence and Computer Science in September 2026 from Sorbonne Université and{' '}
              <a href="https://www.eurecom.fr/">EURECOM</a>, supervised by{' '}
              <a href="https://zuluaga.eurecom.io/">Prof. Maria A. Zuluaga</a>,{' '}
              <a href="https://scholar.google.com/citations?user=SMvz9eEAAAAJ&hl=en">Prof. Sébastien Ourselin</a>{' '}
              and <a href="https://www.kcl.ac.uk/people/michela-antonelli">Dr. Michela Antonelli</a> at{' '}
              <a href="https://www.kcl.ac.uk/">King's College London</a>, with funding from{' '}
              <a href="https://3ia.univ-cotedazur.eu/">3IA Côte d'Azur</a>. Before that, I studied at{' '}
              <a href="https://www.polito.it/">Politecnico di Torino</a>, and worked at{' '}
              <a href="https://amazon.jobs/content/de/teams/transportation-shipping-logistics">Amazon Transportation Services (ATS)</a> in Barcelona, the University of Sheffield, <a href="https://rulen.ai/">Rulen</a> and{' '}
              <a href="https://soundberry.ai/en">SoundBerry</a>.
            </p>
            <p>
              My research asks how learned representations can tell a model when it is wrong under distribution
              shift. I work on representation learning, domain generalisation, generative models and
              retrieval-augmented methods, with a focus on reliable 3D medical image segmentation.
            </p>
            <p className="socials">
              <a href={SCHOLAR} aria-label="Google Scholar" title="Google Scholar">
                <GraduationCap size={30} />
              </a>
              <a href="https://github.com/SanBast" aria-label="GitHub" title="GitHub">
                <Github size={30} />
              </a>
              <a href="https://www.linkedin.com/in/mrcvcn/" aria-label="LinkedIn" title="LinkedIn">
                <Linkedin size={30} />
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email" title="Email">
                <Mail size={30} />
              </a>
              <a href={CV_URL} aria-label="CV" title="Curriculum Vitae" className="cv-link">
                <FileText size={30} /> CV
              </a>
            </p>
          </div>
        </header>
      </div>

      <main className="container">
        <div className="logo-strip" role="list" aria-label="Places I have studied and worked">
          <div className="logo-track">
            {[...logos, ...logos].map((logo, i) => {
              const dup = i >= logos.length;
              return (
                <img
                  key={i}
                  className={dup ? 'logo logo-dup' : 'logo'}
                  src={logo.src}
                  alt={dup ? '' : logo.name}
                  title={logo.name}
                  style={logo.height ? { height: logo.height } : undefined}
                  role={dup ? 'presentation' : 'listitem'}
                />
              );
            })}
          </div>
        </div>

        <section>
          <h3>News</h3>
          <table className="news">
            {newsByYear.map(([year, items]) => (
              <tbody key={year}>
                <tr>
                  <th className="news-year" colSpan={2}>
                    {year}
                  </th>
                </tr>
                {items.map((item, i) => (
                  <tr key={i}>
                    <td className="news-date">{item.date.split(' ')[0]}</td>
                    <td>
                      {item.emoji && (
                        <span className="news-emoji" aria-hidden="true">
                          {item.emoji}{' '}
                        </span>
                      )}
                      {item.text}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </section>

        <section>
          <h3>Publications</h3>
          <ul className="pubs">
            {publications.map((pub) => (
              <Publication key={pub.key} pub={pub} />
            ))}
          </ul>
        </section>

        <section>
          <h3>Beyond research</h3>
          <p>
            I'm Head of Tech at{' '}
            <strong>
              <a href="https://visionaps.it/" target="_blank" rel="noopener">
                Vision APS
              </a>
            </strong>
            , a non-profit offering scholarships, mentorship and career access to talented students
            facing social and geographic barriers, and Vice President of{' '}
            <strong>
              <a href="https://seeleaps.com/" target="_blank" rel="noopener">
                Seele APS
              </a>
            </strong>
            , a cultural association promoting independent festivals in Salento. I'm also a
            University Ambassador for{' '}
            <a href="https://www.novatalent.com/" target="_blank" rel="noopener">
              Nova Talent
            </a>{' '}
            and a volunteer member of{' '}
            <a href="https://admo.it/" target="_blank" rel="noopener">
              ADMO
            </a>
            , the Italian Bone Marrow Donors Association.
          </p>
          <p>
            I'm a multi-instrumentalist. In my free time I try to blend different musical genres,
            lately focusing on music made with my analog synths and guitars drenched in reverb. You
            can find it on{' '}
            <a href="https://soundcloud.com/user-189800668" target="_blank" rel="noopener">
              SoundCloud
            </a>{' '}
            as marvin.
          </p>
        </section>
      </main>

      <footer className="container site-footer">
        <hr />
        <p>
          <a href="#top">
            Back to top <ChevronUp size={14} />
          </a>
        </p>
      </footer>
    </>
  );
};

export default App;
