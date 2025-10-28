import { AiFillHtml5, AiOutlineBlock } from 'react-icons/ai'
import { DiCss3 } from 'react-icons/di'
import { FaCss3, FaJsSquare, FaReact, FaNodeJs, FaLaravel, FaPython } from 'react-icons/fa'
import { SiSolidity, SiPhp, SiRust } from 'react-icons/si'


// Learning topics
export const topics = [
  {
    topicName: "Programming Languages",
    desc: "Dive into our extensive collection of programming resources. Whether you are a beginner or an experienced coder, our tutorials, code snippets, and interactive exercises for JavaScript, Python, HTML, CSS, Solidity, and more will help you enhance your skills and stay ahead in the tech world.",
    link: "/topics/programming",
    bgimg: "/imgs/topicImgs/1.webp",
  },
  {
    topicName: "Global Scholarships & Exchange Programs",
    desc: "Expesh offers a comprehensive collection of global scholarship opportunities for students seeking financial assistance for their education. This section provides detailed information on various scholarships available worldwide, including eligibility criteria, application deadlines, and tips for crafting successful applications. ",
    link: "/topics/globalscholarships",
    bgimg: "/imgs/topicImgs/2.webp"

  },
  {
    topicName: "CSS Exam Preparation - Pakistan",
    desc: "The CSS (Central Superior Services) exam in Pakistan is a competitive examination conducted by the Federal Public Service Commission (FPSC) for recruitment to posts in Basic Pay Scale 17 under the federal government. This prestigious exam is designed to select candidates for various civil services positions, including the Pakistan Administrative Service, Police Service of Pakistan, Foreign Service of Pakistan, and other government departments.",
    link: "/topics/cssexam",
    bgimg: "/imgs/topicImgs/3.webp"

  },
  {
    topicName: "Self-taught education Degree Programs",
    desc: "Self-taught education is a flexible and cost-effective way to earn a degree or certification without attending traditional classes. This section provides information on various self-taught education programs, including online courses, MOOCs, and bootcamps, to help you enhance your skills and advance your career.",
    link: "/topics/selftaughteducation",
    bgimg: "/imgs/topicImgs/5.webp"

  },
  // {
  //   topicName: "UPSC Exam Preparation - India",
  //   desc: "The UPSC (Union Public Service Commission) Civil Services Examination (CSE) is a highly competitive and prestigious exam in India. It is conducted by the UPSC for recruitment to various civil services of the Government of India, including the Indian Administrative Service (IAS), Indian Foreign Service (IFS), Indian Police Service (IPS), and other central services.",
  //   link: "/topics/upscexam",
  //   bgimg: "/imgs/topicImgs/4.webp"

  // },
  

]

// Programming topics
export const data = [
  {
    channel: "1059596076677607524",
    title: "html",
    logo: <AiFillHtml5 className={`cardIMG html`} />,
    img: '/imgs/topicImgs/1.webp',
    desc: "The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser. It can be assisted by technologies such as Cascading Style Sheets and scripting languages such as JavaScript.",
    data: {
      lectures: [],
      courses: [
        {
          title: "Introduction to HTML5 - coursera",
          link: "https://www.coursera.org/learn/html",
        },
      ],
      tutorials: [
        {
          title: "HTML Full Course - FreeCodeCampp",
          link: "https://www.youtube.com/embed/pQN-pnXPaVg",
        },
        {
          title: "HTML Tutorial Hindi/Urdu - CodeWithHary",
          link: "https://www.youtube.com/embed/BsDoLVMnmZs",
        },
      ],
      articles: [
        {
          title: "W3Schools HTML Tutorial",
          link: "https://www.w3schools.com/html/default.asp",
        },
        {
          title: "tutorialPoint HTML Tutorial",
          link: "https://www.tutorialspoint.com/html/index.htm",
        },
        { title: "HTML For Beginners The Easy Way", link: "https://html.com" },
      ],
      projects: [
        {
          title: "Create your first HTML/CSS project - Codecademy",
          link: "https://www.youtube.com/embed/wzWmZYi4qMg",
        },
        {
          title: "HTML & CSS Responsive Website - WEB CIFAR",
          link: "https://www.youtube.com/embed/ZFQkb26UD1Y",
        },
        {
          title: "Website Header Using HTML And- Easy Tutorials",
          link: "https://www.youtube.com/embed/Oa9LTDR9ugU",
        },
      ],
    },
  },
  {
    channel: "1059596790875295826",
    title: "css",
    logo: <DiCss3 className="cardIMG css" />,
    img: '/imgs/topicImgs/2.webp',
    desc: "Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML. CSS is a cornerstone technology of the World Wide Web, alongside HTML and JavaScript.",
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "CSS Tutorial - Zero to Hero - FreeCodeCamp",
          link: "https://www.youtube.com/embed/1Rs2ND1ryYc",
        },
        {
          title: "CSS Tutorial In Hindi/Urdu - CodeWithHarry",
          link: "https://www.youtube.com/embed/Edsxf_NBFrw",
        },
      ],
      articles: [],
      projects: [
        {
          title: "Create your first HTML/CSS project - Codecademy",
          link: "https://www.youtube.com/embed/wzWmZYi4qMg",
        },
        {
          title: "HTML & CSS Responsive Website - WEB CIFAR",
          link: "https://www.youtube.com/embed/ZFQkb26UD1Y",
        },
        {
          title: "Website Header Using HTML And- Easy Tutorials",
          link: "https://www.youtube.com/embed/Oa9LTDR9ugU",
        },
      ],
    },
  },
  {
    channel: "1059596819220414564",
    title: "javascript",
    desc: "JavaScript, often abbreviated JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS. Over 97% of websites use JavaScript on the client side for web page behavior, often incorporating third-party libraries.",
    logo: <FaJsSquare className="cardIMG javascript" />,
    img: '/imgs/topicImgs/3.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "Learn JavaScript Full Course - FreeCodeCampp",
          link: "https://www.youtube.com/embed/PkZNo7MFNFg",
        },
        {
          title: "JavaScript In Hindi/Urdu - CodeWithHary",
          link: "https://www.youtube.com/embed/hKB-YGF14SY",
        },
      ],
      articles: [
        {
          title: "The Basics of Package.json",
          link: "https://nodesource.com/blog/the-basics-of-package-json",
        },
        {
          title: "Synchronous vs Asynchronous JavaScript – Call Stack, Promises, and More",
          link: "https://www.freecodecamp.org/news/synchronous-vs-asynchronous-in-javascript/",
        },
      ],
      projects: [],
    },
  },
  {
    channel: "1059596841353760778",
    title: "reactjs",
    desc: "React is a free and open-source front-end JavaScript library for building user interfaces based on UI components. It is maintained by Meta and a community of individual developers and companies.",
    logo: <FaReact className="cardIMG reactjs" />,
    img: '/imgs/topicImgs/4.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "React Complete Tutorial",
          link: "https://www.youtube.com/embed/iZhV0bILFb0",
        },
        {
          title: "React Tutorial in Hindi/Urdu - CodeWithHary",
          link: "https://www.youtube.com/embed/RGKi6LSPDLU",
        },
      ],
      articles: [
        {
          title: "The Basics of Package.json",
          link: "https://nodesource.com/blog/the-basics-of-package-json",
        },
        {
          title: "Synchronous vs Asynchronous JavaScript – Call Stack, Promises, and More",
          link: "https://www.freecodecamp.org/news/synchronous-vs-asynchronous-in-javascript/",
        },
      ],
      projects: [
        {
          title: "15 React Projects - CodingAddict",
          link: "https://www.youtube.com/embed/ly3m6mv5qvg",
        },
        {
          title: "Upload Images / Files to Firebase In React - Firebase V9 File Upload Tutorial -- PedroTech",
          link: "https://www.youtube.com/embed/YOAeBSCkArA",
        },
      ],
    },
  },
  {
    channel: "1059596943443099738",
    title: "python",
    desc: "Python is a high-level, general-purpose programming language. Its design philosophy emphasizes code readability with the use of significant indentation. Python is dynamically-typed and garbage-collected. It supports multiple programming paradigms, including structured, object-oriented and functional programming.",
    logo: <FaPython className="cardIMG python" />,
    img: '/imgs/topicImgs/5.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "Learn Python - Full Course for Beginners [Tutorial] - FreeCodeCamp",
          link: "https://www.youtube.com/embed/rfscVS0vtbw?si=DE5fKadXMofBPoOn",
        },
        {
          title: "Python Tutorial For Beginners in HindiUrdu/ | Complete Python Course 🔥 - CodeWithHary",
          link: "https://www.youtube.com/embed/UrsmFxEIp5k?si=rqx8cw9mgqTX-BuX",
        }
      ],
      articles: [],
      projects: [
        
        {
          title: "12 Beginner Python Projects - Coding Course",
          link: "https://www.youtube.com/embed/8ext9G7xspg?si=PNjySml6ilybcpuQ",
        }
      ],
    },
  },
  {
    channel: "1059596996517830726",
    title: "nodejs",
    desc: "Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on the V8 engine and executes JavaScript code outside a web browser.",
    logo: <FaNodeJs className="cardIMG nodejs" />,
    img: '/imgs/topicImgs/6.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "Node and Express Tutorial - CodingAddict",
          link: "https://www.youtube.com/embed/TNV0_7QRDwY",
        },
        {
          title: "What the heck is the event loop in Browser? - JSConf",
          link: "https://www.youtube.com/embed/8aGhZQkoFbQ",
        },
        {
          title: "Everything You Need to Know About Node.js Event Loop - node.js",
          link: "https://www.youtube.com/embed/PNa9OMajw9w",
        },
      ],
      articles: [
        {
          title: "The Basics of Package.json",
          link: "https://nodesource.com/blog/the-basics-of-package-json",
        },
        {
          title: "Event Loop, Timers, and process.nextTick()",
          link: "https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/",
        },
      ],
      projects: [
        {
          title: "Node.js Projects - CodingAddict",
          link: "https://www.youtube.com/embed/rltfdjcXjmk",
        },

      ],
    },
  },
  {
    channel: "",
    title: "blockchain",
    desc: "Blockchain is a system of recording information in a way that makes it difficult or impossible to change, hack, or cheat the system. A blockchain is essentially a digital ledger of transactions that is duplicated and distributed across the entire network of computer systems on the blockchain.",
    logo: <AiOutlineBlock className="cardIMG blockchain" />,
    img: '/imgs/topicImgs/7.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "Blockchain Full Course - 4 Hours | Blockchain Tutorial | Blockchain Technology Explained - Edureka",
          link: "https://www.youtube.com/embed/QCvL-DWcojc",
        },
        {
          title: "How does a blockchain work - Simply Explained",
          link: "https://www.youtube.com/embed/SSo_EIwHSd4",
        },
        {
          title: "Blockchain In 7 Minutes | What Is Blockchain | Blockchain Explained|How Blockchain Works - Simplilearn",
          link: "https://www.youtube.com/embed/yubzJw0uiE4",
        },
        {
          title: "How I would learn blockchain if I had to start over - Dapp University",
          link: "https://www.youtube.com/embed/YrHCD7nx29o",
        },
      ],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059597081842548746",
    title: "solidity",
    desc: "Solidity is an object-oriented programming language for implementing smart contracts on various blockchain platforms, most notably, Ethereum. It was developed by Christian Reitwiessner, Alex Beregszaszi, and several former Ethereum core contributors. Programs in Solidity run on Ethereum Virtual Machine.",
    logo: <SiSolidity className="cardIMG solidity" />,
    img: '/imgs/topicImgs/8.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title:
            "Solidity, Blockchain, and Smart Contract Course – Beginner to Expert Python Tutorial - FreeCodeCampp",
          link: "https://www.youtube.com/embed/M576WGiDBdQ",
        },
        {
          title:
            "Ethereum Programming Tutorial - DeFi, Solidity, Truffle, Web3.js - Dapp University",
          link: "https://www.youtube.com/embed/xWFba_9QYmc",
        },
        {
          title:
            "The Complete Guide to Full Stack Ethereum Development - Nader Dabit",
          link: "https://www.youtube.com/embed/a0osIaAOFSE",
        },
        {
          title:
            "Code a Uniswap V3 Frontend that Swaps Tokens | ReactJS, Uniswap V3 SDK, AlphaRouter, EthersJS",
          link: "https://www.youtube.com/embed/IZb6A_UPUqk",
        },
      ],
      articles: [
        {
          title: "ETHEREUM DEVELOPMENT DOCUMENTATION",
          link: "https://ethereum.org/en/developers/docs/",
        },
        {
          title: "Solidity Basics",
          link: "https://docs.soliditylang.org/en/v0.8.13/",
        },
        {
          title: "CryptoZombies",
          link: "https://cryptozombies.io/",
        },
        {
          title: "The Ethernaut",
          link: "https://ethernaut.openzeppelin.com/",
        },
        {
          title: "Full Stack dApp Tutorial Series - Intro",
          link: "https://kauri.io/#collections/Full%20Stack%20dApp%20Tutorial%20Series/full-stack-dapp-tutorial-series-intro/",
        },
        {
          title: "full-blockchain-solidity-course-py github",
          link: "'https://github.com/smartcontractkit/full-blockchain-solidity-course-py",
        },
        {
          title:
            "CryptoKitties Clone In 20 minutes. Non-fungible Token Tutorial",
          link: "https://maksimivanov.com/posts/gradient-coin-tutorial/",
        },
        {
          title: "Deploy NFTs with Truffle, IPFS OpenSea & Polygon",
          link: "https://dev.to/yournewempire/deploy-nfts-with-truffle-ipfs-opensea-polygon-5581'",
        },
        {
          title: "Mastering Ethereum, by Andreas Antonopoulos, Gavin Wood",
          link: "https://github.com/ethereumbook/ethereumbook",
        },
        {
          title: "Hands-On Smart Contract Development with Solidity",
          link: "https://www.oreilly.com/library/view/hands-on-smart-contract/9781492045250/",
        },
      ],
      projects: [
        {
          title:
            "Build and Deploy a Modern Web 3.0 Blockchain App | Solidity, Smart Contracts, Crypto - JavaScript Master",
          link: "https://www.youtube.com/embed/Wn_Kb3MR_cU",
        },
        {
          title: "Blockchain Supply Chain Project - WEB3 Coders",
          link: "https://www.youtube.com/embed/cg0p8oLZgT4",
        },
        {
          title:
            "Build Your First Blockchain App Using Ethereum Smart Contracts and Solidity = FreeCodeCamp",
          link: "https://www.youtube.com/embed/coQ5dg8wM2o",
        },
      ],
    },
  },
  {
    channel: "1059597120350466211",
    title: "php",
    desc: "PHP is a general-purpose scripting language geared toward web development. It was originally created by Danish-Canadian programmer Rasmus Lerdorf in 1994. The PHP reference implementation is now produced by The PHP Group.",
    logo: <SiPhp className="cardIMG php" />,
    img: '/imgs/topicImgs/9.webp',
    data: {
      lectures: [],
      courses: [

      ],
      tutorials: [
        {
          title:
            "PHP Programming Language Full Course - freeCodeCamp",
          link: "https://www.youtube.com/embed/OK_JCtrrv-c",
        },
      ],
      articles: [
        {
          title: "PHP: Hypertext Preprocessor Official doc",
          link: "https://www.php.net/docs.php",
        },
      ],
      projects: [
        {
          title: "Chat Application using PHP with MySQL & JavaScript",
          link: "https://www.youtube.com/embed/VnvzxGWiK54",
        },
      ],
    },
  },
  {
    channel: "1059597167125340180",
    title: "laravel",
    desc: "Laravel is a free, open-source PHP web framework, created by Taylor Otwell and intended for the development of web applications following the model–view–controller architectural pattern and based on Symfony. ",
    logo: <FaLaravel className="cardIMG laravel" />,
    img: '/imgs/topicImgs/3.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "Laravel 8 Tutorial - Full Course for Beginners - FreeCodeCamp",
          link: "https://www.youtube.com/embed/ImtZ5yENzgE",
        },
      ],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059597151321194627",
    title: "rust",
    desc: "Rust is a multi-paradigm, general-purpose programming language designed for performance and safety, especially safe concurrency. It is syntactically similar to C++, but can guarantee memory safety by using a borrow checker to validate references.",
    logo: <SiRust className="cardIMG rustlang" />,
    img: '/imgs/topicImgs/3.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [
        {
          title: "Learn Rust Programming - Complete Course 🦀 - freeCodeCamp",
          link: "https://www.youtube.com/embed/BpPEoZW5IiY?si=76lysQGqTr7WFMjN",
        },
        {
          title: "Rust Programming Language - Full Course - freeCodeCamp",
          link: "https://www.youtube.com/embed/zF34dRivLOw",
        },
      ],
      articles: [],
      projects: [
        { 
          title: "Build A Full Stack Chatbot in Rust (feat. Leptos & Rustformers)",
          link: "https://www.youtube.com/embed/vAjle3c9Xqc?si=zatN_5Nrw67_liyQ",
        },
      ],
    },
  },
];

// Degree Programs
export const selftaughteducationdata = [
  {
    channel: "1059596076677607524",
    title: "Computer Science",
    course: "Computer Science",
    courseCode: "CSProgram",
    link: "/topics/selftaughteducation/CSProgram",
    desc: "Path to a free self-taught education in Computer Science!",
    img: '/imgs/topicImgs/1.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607524",
    title: "Data Science",
    course: "Data Science",
    courseCode: "DSProgram",
    link: "/topics/selftaughteducation/DSProgram",
    desc: " Path to a free self-taught education in Data Science!",
    img: '/imgs/topicImgs/1.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607524",
    title: "Mathematics",
    course: " Mathematics ",
    courseCode: "MathProgram",
    link: "/topics/selftaughteducation/MathProgram",
    desc: " Path to a free self-taught education in Mathematics!",
    img: '/imgs/topicImgs/1.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  }
]

// CSS
export const cssexamtopicscompulsorydata = [
  // English Essay
  {
    channel: "1264826178498334722",
    title: "English Essay",
    course: "English Essay",
    courseCode: "ENGESSAY",
    link: "/topics/cssexam/ENGESSAY",
    desc: "English Essay is a compulsory subject in CSS exams. It assesses the candidate's ability to articulate their thoughts in written English, focusing on coherence, clarity, and logical argumentation.",
    img: 'https://image.lexica.art/full_webp/fa51a066-b6dd-44e6-b5fa-3db84a70b3ec',
    data: {
      pastpapers: [
        {
          title: "Essay Past Paper 2023",
          links: [
            "/pastpapers/english-essays/Essay-2023.jpg",
          ],
        },
        {
          title: "Essay Past Paper 2022",
          links: [
            "/pastpapers/english-essays/Essay-2022.png",
          ],
        },
        {
          title: "Essay Past Paper 2021",
          links: [
            "/pastpapers/english-essays/Essay-2021.png",
          ],
        },
        {
          title: "Essay Past Paper 2020",
          links: [
            "/pastpapers/english-essays/Essay-2020.png",
          ]
        },
        {
          title: "Essay Past Paper 2019",
          links: [
            "/pastpapers/english-essays/Essay-2019.png",
          ]
        },
        {
          title: "Essay Past Paper 2018",
          links: [
            "/pastpapers/english-essays/Essay-2018.png",
          ]
        },
        {
          title: "Essay Past Paper 2017",
          links: [
            "/pastpapers/english-essays/Essay-2017.png",
          ]
        },
        {
          title: "Essay Past Paper 2016",
          links: [
            "/pastpapers/english-essays/Essay-2016.png",
          ]
        }



      ],
      lectures: [
        {
          title: "Class-1 - CSS/PMS English Essay By Arslan Zahid",
          link: "https://www.youtube.com/embed/djD8SrzTPx0?si=irRvhihlVDsNuAM6",
        },
        {
          title: "Class-2 - CSS/PMS English Essay By Arslan Zahid",
          link: "https://www.youtube.com/embed/LsVj5WqnFV0?si=Q5R_zAOa2mWH9yyA",
        },
        {
          title: "Class-3 - CSS/PMS English Essay By Arslan Zahid",
          link: "https://www.youtube.com/embed/3Tlgt9cW3yA?si=MC_FNdEJD8uE38jh",
        },
        {
          title: "Class-4 - CSS/PMS English Essay By Arslan Zahid",
          link: "https://www.youtube.com/embed/qEBGFFMrKkI?si=kxbFSgvQhsTfRluO",
        },
        {
          title: "Class-5 - CSS/PMS English Essay By Arslan Zahid",
          link: "https://www.youtube.com/embed/nKzdd30llbw?si=VeJc8yr1DGEBrZ4m",
        },
        {
          title: "Class-6 - CSS/PMS English Essay By Arslan Zahid",
          link: "https://www.youtube.com/embed/MJdVD6jMlvQ?si=Nf7d5Y8rmuoHHCda",
        },
      ],
      suggestedReading: [
        {
          title: "How to write great Essay",
          author: "Lauren Starkey",
          link: "https://drive.google.com/file/d/1-laPKWRqUvLRQZanJKtEx2HAAmjqsu8z/view",
        },
      ],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  // English (Precis and Composition)
  {
    channel: "1264826178498334722",
    title: "English (Precis and Composition)",
    course: "English (Precis and Composition)",
    courseCode: "ENGPRECIS",
    link: "/topics/cssexam/ENGPRECIS",
    desc: "English (Precis and Composition) is a compulsory subject in CSS exams. It focuses on writing skills, including precis writing, composition, and grammar.",
    img: 'https://image.lexica.art/full_webp/a47540e6-119f-42a3-93ae-b3b23b015e05',
    data: {
      pastpapers: [
        {
          title: "English (Precis and Composition) 2023",
          link: "https://cssaspirants.pk/wp-content/uploads/2023/10/English-PC-2023.pdf",
        },
        {
          title: "English (Precis and Composition) 2022",
          link: "https://cssaspirants.pk/wp-content/uploads/2023/10/English-PC-2022.pdf",
        },
        {
          title: "English (Precis and Composition) 2021",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/English-PC-2021.pdf",
        },
        {
          title: "English (Precis and Composition) 2020",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/English-PC-2020.pdf",
        },
        {
          title: "English (Precis and Composition) 2019",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/English-PC-2019.pdf",
        },
        {
          title: "English (Precis and Composition) 2018",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/English-PC-2018.pdf",
        },
        {
          title: "English (Precis and Composition) 2017",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/English-PC-2017.pdf",
        },
        {
          title: "English (Precis and Composition) 2016",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/English-PC-2016.pdf",
        }



      ],
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
      suggestedReading: [
        {
          title: "English Grammar in Use",
          author: "Raymond Murphy",
          link: "https://drive.google.com/file/d/1-2hJq1J3Fg7mF2jKzj8ZQ1mV6qy5ZQ7B/view",
        },
        {
          title: "Practical English Usage",
          author: "Michael Swan",
          link: "https://drive.google.com/file/d/1-2hJq1J3Fg7mF2jKzj8ZQ1mV6qy5ZQ7B/view",
        },
        {
          title: "The Little, Brown Handbook",
          author: "H. Ramsey Fowler",
          link: "https://drive.google.com/file/d/1-2hJq1J3Fg7mF2jKzj8ZQ1mV6qy5ZQ7B/view",
        },
        {
          title: "A University English Grammar",
          author: "R. Quirk & S. Greenbaum",
          link: "https://drive.google.com/file/d/1-2hJq1J3Fg7mF2jKzj8ZQ1mV6qy5ZQ7B/view",
        },
        {
          title: "Write better, Speak better",
          author: "Readers Digest Association",
          link: "https://drive.google.com/file/d/1-2hJq1J3Fg7mF2jKzj8ZQ1mV6qy5ZQ7B/view",
        },
        {
          title: "Modern English in Action",
          author: "Henry Christ",
          link: "https://drive.google.com/file/d/1-2hJq1J3Fg7mF2jKzj8ZQ1mV6qy5ZQ7B/view",
        }
      ]
    },
  },
  // General Science & Ability
  {
    channel: "1059596076677607527",
    title: "General Science & Ability",
    course: "General Science & Ability",
    courseCode: "GSA",
    link: "/topics/cssexam/GSA",
    desc: "General Science & Ability is a compulsory subject in CSS exams. It covers basic scientific concepts and general mental ability, including analytical reasoning and quantitative analysis.",
    img: 'https://image.lexica.art/full_webp/fd6ef69b-ed75-42b4-b429-d07aff8fddf6',
    data: {
      pastpapers: [
        {
          title: "General Science & Ability Past Paper 2023",
          link: "https://cssaspirants.pk/wp-content/uploads/2023/10/General-Science-Ability-2023.pdf",
        }, 
        {
          title: "General Science & Ability Past Paper 2022",
          link: "https://cssaspirants.pk/wp-content/uploads/2023/10/General-Science-Ability-2022.pdf",
        },
        {
          title: "General Science & Ability Past Paper 2021",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/General-Science-Ability-2021.pdf",
        },
        {
          title: "General Science & Ability Past Paper 2020",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/General-Science-Ability-2020.pdf",
        },
        {
          title: "General Science & Ability Past Paper 2019",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/General-Science-Ability-2019.pdf",
        },
        {
          title: "General Science & Ability Past Paper 2018",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/General-Science-Ability-2018.pdf",
        },
        {
          title: "General Science & Ability Past Paper 2017",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/General-Science-Ability-2017.pdf",
        },
        {
          title: "General Science & Ability Past Paper 2016",
          link: "https://cssaspirants.pk/wp-content/uploads/2021/08/General-Science-Ability-2016.pdf",
        }
      ],
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607528",
    title: "Current Affairs",
    course: "Current Affairs",
    courseCode: "CURRAF",
    link: "/topics/cssexam/CURRAF",
    desc: "Current Affairs is a compulsory subject in CSS exams. It covers a wide range of topics, including national and international politics, economics, science and technology, and social issues. It tests the candidate's knowledge and understanding of current events.",
    img: 'https://image.lexica.art/full_webp/05be614d-d1b3-48b1-97f4-ddc3883263ae',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607529",
    title: "Pakistan Affairs",
    course: "Pakistan Affairs",
    courseCode: "PKAFFAIRS",
    link: "/topics/cssexam/PKAFFAIRS",
    desc: "Pakistan Affairs is a compulsory subject in CSS exams. It covers the history, politics, and socio-economic issues of Pakistan.",
    img: 'https://image.lexica.art/full_webp/35449d72-8c7c-4953-ba18-e2b931c8b7a8',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607530",
    title: "Islamic Studies OR Comparative Study of Major Religions (For Non Muslims)",
    course: "Islamic Studies",
    courseCode: "ISLAMIC",
    link: "/topics/cssexam/ISLAMIC",
    desc: "Islamic Studies is a compulsory subject for Muslim candidates in CSS exams. It covers the principles, history, and teachings of Islam. Non-Muslim candidates can opt for Comparative Study of Major Religions.",
    img: 'https://image.lexica.art/full_webp/90dbe2ab-81e0-4719-8870-98a6ddff3a51',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];

export const cssexamtopicsoptionalgroup1data = [
  {
    channel: "1059596076677607531",
    title: "Accountancy & Auditing",
    course: "Accountancy & Auditing",
    courseCode: "ACCT&AUD",
    group: "Group-I",
    link: "/topics/cssexam/ACCT&AUD",
    desc: "This subject delves into the principles and practices of accounting and financial auditing. It equips candidates with the skills to analyze financial statements, identify financial risks, and ensure compliance with accounting regulations.",
    img: '/imgs/topicImgs/7.webp',
    data: {
      lectures: [
        {
          title: "Class-1 on Accounting by Mr. Rais Ahmed",
          link: "https://www.youtube.com/embed/kWaLMPGcCEc?si=uWpYwN0cHFNE8ymv",
        },
        {
          title: "Class-2 on Accounting by Mr. Rais Ahmed",
          link: "https://www.youtube.com/embed/XG9ZaokJZUw?si=RnUhK4oPeIclDSFS",
        },
        {
          title: "Class-3 on Accounting by Mr. Rais Ahmed",
          link: "https://www.youtube.com/embed/-wHhXTPcQzE?si=mTsxTCzibd1g_ROx",
        }
      ],
      courses: [],
      tutorials: [
        {
          title: "Class 1 on Accounting by Mr. Rais Ahmed",
          link: "https://www.youtube.com/embed/pBvHkv3K3U4",
        },
      ],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607532",
    title: "Economics",
    course: "Economics",
    courseCode: "ECON",
    group: "Group-I",
    link: "/topics/cssexam/ECON",
    desc: "This subject explores economic theories, principles, and models. It equips candidates with the ability to analyze economic trends, understand market behavior, and formulate economic policies.",
    img: '/imgs/topicImgs/8.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607533",
    title: "Computer Science",
    course: "Computer Science",
    courseCode: "COMPSCI",
    group: "Group-I",
    link: "/topics/cssexam/COMPSCI",
    desc: "This subject introduces fundamental concepts of computer science, including programming languages, algorithms, data structures, and computer architecture. It assesses the candidate's analytical and problem-solving skills in a computational context.",
    img: '/imgs/topicImgs/9.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];

export const cssexamtopicsoptionalgroup2data = [
  {
    channel: "1059596076677607534",
    title: "Physics",
    course: "Physics",
    courseCode: "PHYS",
    group: "Group-II",
    link: "/topics/cssexam/PHYS",
    desc: "This subject covers the fundamental principles of physics, encompassing mechanics, thermodynamics, electromagnetism, optics, and atomic physics. It assesses the candidate's understanding of physical laws, problem-solving abilities, and analytical skills in a scientific context.",
    img: '/imgs/topicImgs/10.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607535",
    title: "Chemistry",
    course: "Chemistry",
    courseCode: "CHEM",
    group: "Group-II",
    link: "/topics/cssexam/CHEM",
    desc: "This subject explores the fundamental concepts of chemistry, including atomic structure, chemical bonding, reactions, states of matter, and solutions. It assesses the candidate's understanding of chemical principles, ability to solve chemical problems, and analytical skills in a laboratory setting.",
    img: '/imgs/topicImgs/11.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607536",
    title: "Applied Mathematics",
    course: "Applied Mathematics",
    courseCode: "APPMATH",
    group: "Group-II",
    link: "/topics/cssexam/APPMATH",
    desc: "This subject focuses on the application of mathematical concepts to solve problems in various fields, including engineering, physics, economics, and computer science. It assesses the candidate's ability to use mathematical tools, analyze data, and model real-world scenarios.",
    img: '/imgs/topicImgs/12.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];

export const cssexamtopicsoptionalgroup3data = [
  {
    channel: "1059596076677607537",
    title: "Business Administration",
    course: "Business Administration",
    courseCode: "BUSADM",
    group: "Group-III",
    link: "/topics/cssexam/BUSADM",
    desc: "This subject covers the core principles of business management, including marketing, finance, accounting, human resource management, and operations management. It equips candidates with the knowledge and skills to analyze business environments, make strategic decisions, and lead organizations effectively.",
    img: '/imgs/topicImgs/13.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607538",
    title: "Public Administration",
    course: "Public Administration",
    courseCode: "PUBADM",
    group: "Group-III",
    link: "/topics/cssexam/PUBADM",
    desc: "This subject explores the theories and practices of public administration, focusing on governance, policy formulation, implementation, and service delivery. It equips candidates with the skills to manage public institutions, design effective policies, and address public needs.",
    img: '/imgs/topicImgs/14.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607539",
    title: "Governance & Public Policies",
    course: "Governance & Public Policies",
    courseCode: "GOV&PUBPOL",
    group: "Group-III",
    link: "/topics/cssexam/GOV&PUBPOL",
    desc: "This subject examines the principles and practices of good governance, including transparency, accountability, participation, and the rule of law. It also explores the process of formulating and implementing public policies to address social, economic, and environmental challenges.",
    img: '/imgs/topicImgs/15.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];

export const cssexamtopicsoptionalgroup4data = [
  {
    channel: "1059596076677607540",
    title: "History of Pakistan & India",
    course: "History of Pakistan & India",
    courseCode: "HPKIN",
    group: "Group-IV",
    link: "/topics/cssexam/HPKIN",
    desc: "This subject explores the historical development of Pakistan and India, from ancient civilizations to the present day. It assesses the candidate's understanding of political, social, economic, and cultural trends that shaped these regions.",
    img: '/imgs/topicImgs/16.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607541",
    title: "Islamic History & Culture",
    course: "Islamic History & Culture",
    courseCode: "ISHIST&CUL",
    group: "Group-IV",
    link: "/topics/cssexam/ISHIST&CUL",
    desc: "This subject delves into the history and development of Islam, its major figures, schools of thought, and cultural contributions. It assesses the candidate's understanding of Islamic civilization, its impact on world history, and its contemporary relevance.",
    img: '/imgs/topicImgs/17.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607542",
    title: "British History",
    course: "British History",
    courseCode: "BRITHIST",
    group: "Group-IV",
    link: "/topics/cssexam/BRITHIST",
    desc: "This subject explores the political, social, economic, and cultural development of Britain from the early modern period to the present day. It assesses the candidate's understanding of major events, figures, and trends that shaped British history and its global influence.",
    img: '/imgs/topicImgs/18.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];

export const cssexamtopicsoptionalgroup5data = [
  {
    channel: "1059596076677607543",
    title: "Gender Studies",
    course: "Gender Studies",
    courseCode: "GNDRSTUD",
    group: "Group-V",
    link: "/topics/cssexam/GNDRSTUD",
    desc: "This subject examines gender roles, relations, and inequalities in society. It explores concepts like patriarchy, feminism, masculinity, and femininity. It assesses the candidate's understanding of gender issues, their impact on social development, and potential solutions for promoting gender equality.",
    img: '/imgs/topicImgs/19.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607544",
    title: "Environmental Sciences",
    course: "Environmental Sciences",
    courseCode: "ENVSCI",
    group: "Group-V",
    link: "/topics/cssexam/ENVSCI",
    desc: "This subject explores the interactions between human activities and the environment. It covers topics like ecology, pollution, climate change, and sustainable development. It assesses the candidate's understanding of environmental challenges, potential solutions, and policies for environmental protection.",
    img: '/imgs/topicImgs/20.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607545",
    title: "Agriculture & Forestry",
    course: "Agriculture & Forestry",
    courseCode: "AGRI&FOR",
    group: "Group-V",
    link: "/topics/cssexam/AGRI&FOR",
    desc: "This subject explores the principles and practices of agriculture and forestry. It covers topics like crop production, livestock management, soil conservation, and forest management. It assesses the candidate's understanding of food security, sustainable resource management, and the role of agriculture and forestry in national development.",
    img: '/imgs/topicImgs/21.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];

export const cssexamtopicsoptionalgroup6data = [
  {
    channel: "1059596076677607546",
    title: "Law",
    course: "Law",
    courseCode: "LAW",
    group: "Group-VI",
    link: "/topics/cssexam/LAW",
    desc: "This subject introduces fundamental legal principles and concepts. It covers topics like constitutional law, criminal law, civil law, and jurisprudence. It assesses the candidate's understanding of the legal system, ability to analyze legal issues, and apply legal principles to solve problems.",
    img: '/imgs/topicImgs/22.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607547",
    title: "Constitutional Law",
    course: "Constitutional Law",
    courseCode: "CONSTLAW",
    group: "Group-VI",
    link: "/topics/cssexam/CONSTLAW",
    desc: "This subject delves deeper into the structure and principles of a constitution. It focuses on the Pakistani constitution, its historical development, fundamental rights, and distribution of power between various organs of the state. It assesses the candidate's understanding of constitutional provisions, their application in real-world scenarios, and the importance of upholding the rule of law.",
    img: '/imgs/topicImgs/23.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607548",
    title: "International Law",
    course: "International Law",
    courseCode: "INTLAW",
    group: "Group-VI",
    link: "/topics/cssexam/INTLAW",
    desc: "This subject explores the principles and rules governing relations between states. It covers topics like treaties, international organizations, human rights law, and the law of the sea. It assesses the candidate's understanding of the international legal framework, its role in maintaining peace and security, and the challenges of globalization.",
    img: '/imgs/topicImgs/24.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];

export const cssexamtopicsoptionalgroup7data = [
  {
    channel: "1059596076677607549",
    title: "Journalism & Mass Communication",
    course: "Journalism & Mass Communication",
    courseCode: "JRNLSM&MC",
    group: "Group-VII",
    link: "/topics/cssexam/JRNLSM&MC",
    desc: "This subject explores the theories and practices of journalism and mass communication. It covers topics like news reporting, media ethics, communication theories, and the impact of media on society. It assesses the candidate's understanding of the role of media in a democracy, ability to communicate effectively, and critically analyze media content.",
    img: '/imgs/topicImgs/25.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607550",
    title: "Psychology",
    course: "Psychology",
    courseCode: "PSYCH",
    group: "Group-VII",
    link: "/topics/cssexam/PSYCH",
    desc: "This subject introduces fundamental psychological concepts and principles. It covers topics like human development, learning, memory, motivation, personality, and social psychology. It assesses the candidate's understanding of human behavior, mental processes, and the application of psychology in various contexts.",
    img: '/imgs/topicImgs/26.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
  {
    channel: "1059596076677607551",
    title: "Geography",
    course: "Geography",
    courseCode: "GEO",
    group: "Group-VII",
    link: "/topics/cssexam/GEO",
    desc: "This subject explores the physical and human geography of the world. It covers topics like climate, landforms, population distribution, economic activity, and political geography. It assesses the candidate's understanding of spatial relationships, global issues, and the importance of geography in understanding world affairs.",
    img: '/imgs/topicImgs/27.webp',
    data: {
      lectures: [],
      courses: [],
      tutorials: [],
      articles: [],
      projects: [],
    },
  },
];






