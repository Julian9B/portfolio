import airbornePreview from './assets/airborne/preview.png'
import airborneAirship from './assets/airborne/airship.png'
import airborneBlenderView from './assets/airborne/blender-editor-view.png'
import airborneGameUi from './assets/airborne/game-ui.png'
import airborneMooringTest from './assets/airborne/mooring-test.png'
import airbornePrototype from './assets/airborne/prototype.png'
import airborneUnityView from './assets/airborne/unity-editor-view.png'
import zseeimPreview from './assets/zseeim/preview.png'
import zseeimAdminSignIn from './assets/zseeim/admin-sign-in.png'
import zseeimFigmaComparison from './assets/zseeim/figma-comparison.png'
import zseeimFigmaPrototype from './assets/zseeim/figma-prototype.png'
import zseeimMobileMenu from './assets/zseeim/menu-mobile.png'
import zseeimSubPageMenu from './assets/zseeim/sub-page-menu.png'
import zseeimComparison from './assets/zseeim/old-and-new.png'

export const projects = [
  {
    id: 'airborne',
    number: '01',
    title: 'AIRBORNE',
    summary:
      'A Unity-based airship simulator, featuring 2D and 3D assets, physics, and dynamic systems.',
    cover: airbornePreview,
    coverAlt: 'A 3D-rendered airship flying above the sea in AIRBORNE.',
    timeline: '2025 — present',
    technologies: ['Unity', 'C#', 'Blender', 'Figma'],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/Julian9B/airborne',
      },
      {
        label: 'Figma prototype',
        href: 'https://www.figma.com/design/q6Atkx48Dak38idBE46ZwX/AIRBORNE?node-id=0-1&t=PtR777qLgZfy670T-1',
      },
    ],
    overview:
      'As a fan of flight simulators and various aircraft, I was disappointed by the lack of games that would allow me to pilot a real airship. So, I decided to create one myself. I also saw it as a great learning opportunity to explore the capabilities of the Unity engine, gain experience with 3D modeling and animation, and develop my design skills in a real product. After some initial experiments with 2D projects in Unity, I moved on to a slightly more ambitious 3D project. AIRBORNE was born.',
    selfMade: [
      'Core concept and gameplay loop.',
      'Game systems, player controls, and 3D environment in Unity.',
      '2D and 3D assets for the game.',
      'UI design and implementation.',
    ],
    aiUses: [
      'Brainstorming the mechanics.', 
      'Support in troubleshooting.',
      'Suggesting potential improvements.',
      'Design decisions, gameplay direction, and final code review remain my role.',
    ],
    gallery: [
      {
        src: airborneAirship,
        alt: 'An airship 3D asset in the light of the setting sun in AIRBORNE.',
        caption: 'Gameplay: Custom airship model in the game\'s environment.',
      },
      {
        src: airborneGameUi,
        alt: 'Airship over the sea, with a control panel and a crew assignment menu visible.',
        caption: 'Interface: Temporary game UI and crew management menu.',
      },
      {
        src: airborneMooringTest,
        alt: 'Airship connected with a rope to a mast in a Unity test scene.',
        caption: 'Gameplay: Testing the airship mooring sequence in Unity.',
      },
      {
        src: airbornePrototype,
        alt: 'A couple of Figma wireframes, showing different vehicle tree layouts.',
        caption: 'Design: Comparing alternative interface ideas in Figma.',
      },
      {
        src: airborneUnityView,
        alt: 'AIRBORNE project open in the Unity editor.',
        caption: 'Work in progress: The project scene open in Unity.',
      },
      {
        src: airborneBlenderView,
        alt: 'Airship model open in Blender.',
        caption: 'From Blender to Unity: The airship model during Blender editing.',
      },
    ],
  },
  {
    id: 'zseeim',
    number: '02',
    title: 'ZSEEiM frontend',
    summary:
      'Interface design for a high school website, with a focus on responsiveness, clarity and usability.',
    cover: zseeimPreview,
    coverAlt: 'The ZSEEiM secondary school building on a sunny day.',
    timeline: '2025 — 2025',
    technologies: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/Julian9B/zseeim-frontend',
      },
      {
        label: 'Figma prototype',
        href: 'https://www.figma.com/design/3J7LEYQO8uK3zt6123ukt5/ZSEEIM---frontend?t=kFNEn4GiyKZoV49e-1',
      },
    ],
    overview:
      'During my educucation at the ZSEEiM secondary school, I took part in a project to redesign the school\'s website. The goal was to create a more modern and user-friendly interface, while also ensuring that the content was well-organized and easy to navigate. My contributions included creating a Figma prototype of the website\'s landing page, along with a couple of sub-pages, as well as implementing the design in HTML, CSS, and JavaScript, which was later further refined and integrated into the final website as dynamic components and stylesheets. I am very satisfied with what we were able to achieve in terms of simplifying and modernizing the design, as well as responsiveness of the proposed solution.',
    selfMade: [
      'Figma prototype of the website\'s elements.',
      'HTML/CSS/JavaScript implementation of certain components.',
    ],
    aiUses: [
      'Used AI to generate some elements of website\'s visual content, such as images.',
      'Design decisions and code review remained my responsibility.',
    ],
    gallery: [
      {
        src: zseeimFigmaPrototype,
        alt: 'Figma prototype of three website pages, side by side.',
        caption: 'Prototype: Mockups of the homepage and subpages in Figma.',
      },
      {
        src: zseeimFigmaComparison,
        alt: 'Two different Figma designs of the landing page, side by side.',
        caption: 'Prototype: Comparing two alternative landing page designs.',
      },
      {
        src: zseeimMobileMenu,
        alt: 'ZSEEiM navigation menu open on a mobile device.',
        caption: 'Interface: Responsive landing page navigation menu.',
      },
      {
        src: zseeimSubPageMenu,
        alt: 'ZSEEiM sub-page with its navigation menu open.',
        caption: 'Interface: Navigation menu adapted for sub-pages.',
      },
      {
        src: zseeimAdminSignIn,
        alt: 'ZSEEiM admin sign-in interface, showing the login form and messages for failure/success.',
        caption: 'Interface: Administration sign-in screen design.',
      },
      {
        src: zseeimComparison,
        alt: 'Comparison between the old and new ZSEEiM website layouts.',
        caption: 'The outcome: Visual comparison of the old website and the proposed design.',
      },
    ],
  },
]
