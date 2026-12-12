import { TeamMember } from './TeamMember';

// All 2027 photos live in public/images/teamPhotos/2027/
const tp = 'images/teamPhotos/2027';
const dummy = 'images/teamPhotos/dummy.jpg'; // placeholder for missing photos

// steer
const ishkirat = `${tp}/ishkirat.jpg`;
const samaira = `${tp}/samaira.jpg`;
const james = `${tp}/james.jpg`;
const aditya = `${tp}/aditya.jpg`;
const anushka = `${tp}/anushka.jpg`;
const karthik = `${tp}/karthik.jpg`;

// careers
const nitya = `${tp}/nitya.jpg`;

// expanse
const ali = `${tp}/ali.jpg`;

// hr
const carrie = `${tp}/carrie.jpg`;
const kavin = `${tp}/kavin.jpg`;
const sahanna = `${tp}/sahanna.jpg`;

// multimedia
const abinaya = `${tp}/abinaya.jpg`;
const jayla = `${tp}/jayla.jpg`;

// rnd
const ahab = `${tp}/ahab.jpg`;
const arnon = `${tp}/arnon.jpg`;

// socials
const rithika = `${tp}/rithika.jpg`;
const sukrit = `${tp}/sukrit.jpg`;
const mark = `${tp}/mark.jpg`;

// spons
const aaditya = `${tp}/aaditya.jpg`;

// turftop
const anton = `${tp}/anton.jpg`;
const prima = `${tp}/prima.jpg`;

// row layouts (same as previous years)
const pairRow =
  'sm:gap-30 mx-auto mt-8 grid w-fit grid-cols-1 gap-10 sm:grid-cols-2 md:gap-60';
const gridRow = 'mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3';

export function Team2027() {
  return (
    <>
      {/* STEER profiles */}
      <h3
        style={{
          fontSize: '2.4rem',
          fontWeight: 'bold',
          marginTop: '3rem',
        }}
      >
        STEER
      </h3>

      {/* top row */}
      <div className={pairRow}>
        <TeamMember
          imageSrc={ishkirat}
          name="Ishkirat Singh"
          role="Co-President"
          linkedin="https://www.linkedin.com/in/ishkirat-singh-3763922b6/"
        />
        <TeamMember
          imageSrc={samaira}
          name="Samaira Sehgal"
          role="Co-President"
          linkedin="https://www.linkedin.com/in/samairasehgal/"
        />
      </div>

      {/* second row */}
      <div className={gridRow}>
        <TeamMember
          imageSrc={karthik}
          name="Karthik Sunder Raj"
          role="Secretary"
          linkedin="https://www.linkedin.com/in/karthik-sunder-raj/"
        />
        <TeamMember
          imageSrc={dummy}
          name="Hemansh Nayampalli"
          role="Treasurer"
          linkedin="https://www.linkedin.com/in/hemansh-nayampalli/"
        />
        <TeamMember
          imageSrc={anushka}
          name="Anushka Palayanur"
          role="Vice President of Internals"
          linkedin="https://www.linkedin.com/in/anushka-palayanur-8595382ab/"
        />
        <TeamMember
          imageSrc={aditya}
          name="Aditya Bavigadda"
          role="Vice President of Externals"
          linkedin="https://www.linkedin.com/in/aditya-bavigadda-71a232212/"
        />
        <TeamMember
          imageSrc={james}
          name="James Deng"
          role="Vice President of Projects"
          linkedin="https://www.linkedin.com/in/james-deng-854a64388/"
        />
        <TeamMember
          imageSrc={dummy}
          name="Felix Mathew"
          role="Vice President of Projects"
          linkedin="https://www.linkedin.com/in/felix-mathew-8565322bb/"
        />
      </div>

      {/* dashed section seperator line */}
      <div
        style={{
          marginTop: '2.5rem',
          height: '5px',
          backgroundImage:
            'repeating-linear-gradient(to right, #FFD700, #FFD700 40px, transparent 40px, transparent 80px)',
          width: '92%',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      />

      {/* director profiles */}
      <h3
        style={{
          fontSize: '2.4rem',
          fontWeight: 'bold',
          marginTop: '3rem',
        }}
      >
        DIRECTORS
      </h3>

      {/* careers row */}
      <div className={pairRow}>
        <TeamMember
          imageSrc={dummy}
          name="Kristina Mar"
          role="Careers Director"
          linkedin="https://www.linkedin.com/in/kristina-mar-42b815202/"
        />
        <TeamMember
          imageSrc={nitya}
          name="Nitya Kaushik"
          role="Careers Director"
          linkedin="https://www.linkedin.com/in/nitya-kaushik-395445355/"
        />
      </div>

      {/* expanse row - 3 members */}
      <div className={gridRow}>
        <TeamMember
          imageSrc={ali}
          name="Ali Ali"
          role="Expanse Director"
          linkedin="https://www.linkedin.com/in/ali-ali0/"
        />
        <TeamMember
          imageSrc={dummy}
          name="Stacy Zhang"
          role="Expanse Director"
          linkedin="https://www.linkedin.com/in/stacy-zhang-b4b608315/"
        />
        <TeamMember
          imageSrc={dummy}
          name="Charlie Rogers"
          role="Expanse Director"
        />
      </div>

      {/* hr row - 3 members */}
      <div className={gridRow}>
        <TeamMember
          imageSrc={carrie}
          name="Carrie Luo"
          role="HR Director"
          linkedin="https://www.linkedin.com/in/carrie-luo/"
        />
        <TeamMember
          imageSrc={kavin}
          name="Kavin Maran"
          role="HR Director"
          linkedin="https://www.linkedin.com/in/kavin-maran-14932b311/"
        />
        <TeamMember
          imageSrc={sahanna}
          name="Sahanna Sri"
          role="HR Director"
          linkedin="https://www.linkedin.com/in/sahannasri/"
        />
      </div>

      {/* IT row */}
      <div className={pairRow}>
        <TeamMember
          imageSrc={dummy}
          name="Janice Joju"
          role="IT Director"
          linkedin="https://www.linkedin.com/in/janicejoju27/"
        />
        <TeamMember
          imageSrc={dummy}
          name="Sivatharshan Sivaranjan"
          role="IT Director"
          linkedin="https://www.linkedin.com/in/sivatharshan-sivaranjan-2b53b8244/"
        />
      </div>

      {/* marketing row */}
      <div className={pairRow}>
        <TeamMember
          imageSrc={dummy}
          name="Naina Mathews"
          role="Marketing Director"
          linkedin="https://www.linkedin.com/in/naina-mathews-08481834a/"
        />
        <TeamMember
          imageSrc={dummy}
          name="Pahal Wasu"
          role="Marketing Director"
          linkedin="https://www.linkedin.com/in/pahalwasu/"
        />
      </div>

      {/* multimedia row */}
      <div className={pairRow}>
        <TeamMember
          imageSrc={abinaya}
          name="Abinaya Umakanthan"
          role="Multimedia Director"
          linkedin="https://www.linkedin.com/in/abinaya-umakanthan-12b56334a/"
        />
        <TeamMember
          imageSrc={jayla}
          name="Jayla Yuen"
          role="Multimedia Director"
          linkedin="https://www.linkedin.com/in/jayla-yuen-23091326a/"
        />
      </div>

      {/* R&D row - 3 members */}
      <div className={gridRow}>
        <TeamMember
          imageSrc={dummy}
          name="Alen Jowins"
          role="R&D Director"
          linkedin="https://www.linkedin.com/in/alen-jowins-56a8b6315/"
        />
        <TeamMember
          imageSrc={ahab}
          name="Ahab Iqbal"
          role="R&D Director"
          linkedin="https://www.linkedin.com/in/ahab-iqbal-764421166/"
        />
        <TeamMember
          imageSrc={arnon}
          name="Arnon Masum"
          role="R&D Director"
          linkedin="https://www.linkedin.com/in/arnon-masum-4a7749224/"
        />
      </div>

      {/* socials row - 3 members */}
      <div className={gridRow}>
        <TeamMember
          imageSrc={rithika}
          name="Rithika Sivakkumaran"
          role="Socials Director"
          linkedin="https://www.linkedin.com/in/rithika-sivakkumaran-76b731358/"
        />
        <TeamMember
          imageSrc={sukrit}
          name="Sukrit Mehra"
          role="Socials Director"
          linkedin="https://www.linkedin.com/in/sukrit-m-569471233/"
        />
        <TeamMember
          imageSrc={mark}
          name="Mark Su"
          role="Socials Director"
          linkedin="https://www.linkedin.com/in/mark-s-1b0149331/"
        />
      </div>

      {/* sponsorships row */}
      <div className={pairRow}>
        <TeamMember
          imageSrc={dummy}
          name="Ishita Gupta"
          role="Sponsorships Director"
        />
        <TeamMember
          imageSrc={aaditya}
          name="Aaditya Davey"
          role="Sponsorships Director"
          linkedin="https://www.linkedin.com/in/aaditya-davey-77732730a/"
        />
      </div>

      {/* turftop row */}
      <div className={pairRow}>
        <TeamMember
          imageSrc={anton}
          name="Anton Jusayan"
          role="Turftop Director"
        />
        <TeamMember
          imageSrc={prima}
          name="Prima Namatra"
          role="Turftop Director"
          linkedin="https://www.linkedin.com/in/prima-namatra-92506132b/"
        />
      </div>
    </>
  );
}
