import Link from "next/link";
import { useState } from "react";
import { BiArrowBack } from "react-icons/bi";

const scholarships = [
    {
        id: 1,
        name: "Fulbright Scholarships USA",
        description: "The Fulbright Program is the flagship international educational exchange program sponsored by the U.S. government and is designed to increase mutual understanding between the people of the United States and the people of other countries. The program offers scholarships for students, scholars, teachers, professionals, and groups to study, teach, conduct research, exchange ideas, and contribute to finding solutions to shared international concerns.",
        timeline: " Applications are open in mid of February till mid of May.",
        links: [
            { text: "Fulbright Scholarship Official Website", url: "https://fulbrightscholars.org/" },
            { text: "Fulbright Scholarship Pakistan Website", url: "https://usefp.org/scholarships/fulbright-degree.cfm" }
        ]
    },
    {
        id: 2,
        name: "Australian Government Research Training Programs (RTPS)",
        description: "The Australian Government Research Training Program (AGRTP) Scholarships (International) are specifically intended to support international students to undertake a research higher degree at Flinders University. The scholarships are towards a Doctorate or Master’s Degree by Research. The AGRTPS includes an international tuition fee offset, a living stipend, and Overseas Health Care coverage.",
        links: [
            { text: "Official Website", url: "https://www.sydney.edu.au/scholarships/domestic/postgraduate-research/australian-government-research-training-program.html" }
        ]
    },
    {
        id: 3,
        name: "MEXT Scholarship Japan",
        description: "The Ministry of Education, Culture, Sports, Science, and Technology (MEXT) of Japan offers scholarships to international students who wish to study at Japanese universities as undergraduate students under the Japanese Government (MEXT) Scholarship Program.",
        links: [
            { text: "MEXT Japan Official Website", url: "https://www.pk.emb-japan.go.jp/itpr_en/MEXT_Research_Scholarship.html" }
        ]
    },
    {
        id: 4,
        name: "DAAD Germany",
        description: "DAAD scholarships are the most prestigious scholarships in Germany. They are awarded to students from around the world who wish to study in Germany. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members",
        links: [
            { text: "DAAD Official Website", url: "https://www.daad.de/en/" }
        ]
    },
    {
        id: 5,
        name: "Chinese Government Scholarships",
        description: "Chinese Government Scholarship, also known as CSC scholarship, is a full scholarship provided by Chinese government for international students to study in China. CSC scholarships are awarded by Chinese Scholarship Council (CSC) to international students in Chinese universities associated with CSC.",
        links: [
            { text: "Website", url: "https://www.chinesescholarshipcouncil.com/" }
        ]
    },
    {
        id: 6,
        name: "Bangkok Government Scholarships",
        description: "The Bangkok Government Scholarships are awarded to international students who wish to study in Bangkok, Thailand. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://www.bangkok.go.th" }
        ]
    },
    {
        id: 7,
        name: "Turkiye Burslari Scholarships",
        description: "Turkiye Burslari Scholarships are awarded to international students who wish to study in Turkey. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://www.turkiyeburslari.gov.tr/" }
        ]
    },
    {
        id: 8,
        name: "Gates Cambridge Scholarships",
        description: "The Gates Cambridge Scholarship is a prestigious, highly competitive full-cost scholarship awarded to outstanding applicants from countries outside the UK to pursue a full-time postgraduate degree in any subject available at the University of Cambridge.",
        links: [
            { text: "Cambridge Official Website", url: "https://www.gatescambridge.org/" }
        ]
    },
    {
        id: 9,
        name: "Hungary Government Scholarships",
        description: "The Stipendium Hungaricum Scholarship Programme was launched in 2013 by the Hungarian Government. The main goal of the programme regarding the education policy is to support the internationalization of the Hungarian higher education and its constant development, to strengthen the international relations of the Hungarian academic and research community, to enhance the cultural diversity of the higher education institutions and to promote the good reputation and competitiveness of the Hungarian higher education throughout the world.",
        links: [
            { text: "Official Website", url: "https://apply.stipendiumhungaricum.hu/" }
        ]
    },
    {
        id: 10,
        name: "Italian Government Scholarships",
        description: "The Italian Government Scholarships are awarded to international students who wish to study in Italy. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Scholarship List", url: "https://scholarshiproar.com/italy-scholarships-for-international-students/#:~:text=More%20than%20800%20scholarships%20are,health%20insurance%20and%20travel%20allowance." }
        ]
    },
    {
        id: 11,
        name: "KAAD Scholarships Germany",
        description: "The KAAD scholarships are targeted to students from developing countries in Africa, Asia, the Middle East, and Latin America. KAAD scholarships are awarded for postgraduate studies (master's and PhD) and for academic research stays in Germany.",
        links: [
            { text: "KAAD Official Website", url: "https://www.kaad.de/en/stipendien" }
        ]
    },
    {
        id: 12,
        name: "Chevening Scholarships",
        description: "Chevening Scholarships are the UK government’s global scholarship program, funded by the Foreign and Commonwealth Office (FCO) and partner organizations. The scholarships are awarded to outstanding scholars with leadership potential. Awards are typically for a one-year Master’s degree. Most Chevening Scholarships cover tuition fees, a living allowance at a set rate (for one individual), an economy class return airfare to the UK, and additional grants to cover essential expenditure.",
        links: [
            { text: "Chevening Official Website", url: "https://www.chevening.org/" }
        ]
    },
    {
        id: 13,
        name: "Gates Scholarship USA",
        description: "The Gates Scholarship (TGS) is a highly selective, last-dollar scholarship for outstanding, minority, high school seniors from low-income households. Each year, the scholarship is awarded to exceptional student leaders, with the intent of helping them realize their maximum potential.",
        timeline: "Applications are open in mid of July till mid of September.",
        links: [
            { text: "Gates Scholarship Official Website", url: "https://www.thegatesscholarship.org/scholarship" }
        ]
    },
    {
        id: 14,
        name: "Vanier Canada Graduate Scholarships",
        description: "The Vanier Canada Graduate Scholarships (Vanier CGS) was created to attract and retain world-class doctoral students and to establish Canada as a global center of excellence in research and higher learning. The scholarships are towards a doctoral degree (or combined MA/Ph.D. or MD/Ph.D.) at participating Canadian Universities.",
        links: [
            { text: "Vanier Canada Official Website", url: "https://vanier.gc.ca/en/home-accueil.html" }
        ]
    },
    {
        id: 15,
        name: "McCall MacBain Scholarships Canada",
        description: "The McCall MacBain Scholarships at McGill University are Canada's first comprehensive leadership-based scholarship for master's and professional degree students. The scholarships are for students who are pursuing a master's or professional degree at McGill University in Canada.",
        links: [
            { text: "McGill Official Website", url: "https://www.mcgill.ca/gradapplicants/funding/external/mccall-macbain-scholarship" }
        ]
    },
    {
        id: 16,
        name: "Knight-Hennessy Scholarships USA",
        description: "The Knight-Hennessy Scholars program cultivates a diverse, multidisciplinary community of emerging leaders from around the world and guides them to collaborate, innovate, and communicate as they prepare to address the complex challenges facing society.",
        links: [
            { text: "Knight-Hennessy Scholarships Official Website", url: "https://knight-hennessy.stanford.edu/" }
        ]
    },
    {
        id: 17,
        name: "Canadian Government Banting Scholarships",
        description: "The Banting Postdoctoral Fellowships program provides funding to the very best postdoctoral applicants, both nationally and internationally, who will positively contribute to the country's economic, social, and research-based growth. The program is open to both Canadian and international applicants.",
        links: [
            { text: "Banting Scholarships Official Page", url: "https://banting.fellowships-bourses.gc.ca/en/home-accueil.html" }
        ]
    },
    {
        id: 18,
        name: "Austrian Government Scholarships",
        description: "The Austrian Government Scholarships are awarded to international students who wish to study in Austria. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://studyinaustria.at/en/useful-tips/questions-and-answers/scholarships" },
            { text: "HEC Official Guide for Pakistani Students", url: "https://www.hec.gov.pk/english/scholarshipsgrants/Guidelines/Pages/Guideline-for-Austria.aspx" }
        ]
    },
    {
        id: 19,
        name: "Lester B. Pearson Scholarships",
        description: "The Lester B. Pearson International Scholarship Program at the University of Toronto is intended to recognize international students who demonstrate exceptional academic achievement and creativity and who are recognized as leaders within their school. A special emphasis is placed on the impact the student has had on the life of their school and community, and their future potential to contribute positively to the global community.",
        links: [
            { text: "Lester B. Pearson Scholarships Official Website", url: "https://future.utoronto.ca/pearson/about/" }
        ]
    },
    {
        id: 20,
        name: "Rhodes Scholarship Canada",
        description: "The Rhodes Scholarship is the oldest (first awarded in 1902) and perhaps most prestigious international scholarship program, enabling outstanding young people from around the world to study at the University of Oxford.",
        links: [
            { text: "Rhodes Scholarship Official Website", url: "https://www.rhodeshouse.ox.ac.uk/scholarships/applications/canada/" }
        ]
    },
    {
        id: 21,
        name: "Singapore International Graduate Award",
        description: "The Singapore International Graduate Award (SINGA) is a collaboration between the Agency for Science, Technology & Research (A*STAR), the Nanyang Technological University (NTU), the National University of Singapore (NUS), the Singapore University of Technology and Design (SUTD), and the Singapore Management University (SMU). PhD training will be carried out in English at your chosen lab at A*STAR Research Institutes, NTU, NUS, SUTD, or SMU.",
        links: [
            { text: "Singapore International Graduate Award Official Website", url: "https://www.a-star.edu.sg/Scholarships/for-graduate-studies/singapore-international-graduate-award-singa" }
        ]
    },
    {
        id: 22,
        name: "Heinrich Boll Foundation Scholarship",
        description: "The Heinrich Böll Foundation grants scholarships to approximately 1,200 undergraduates, graduates, and doctoral students of all subjects and nationalities per year, who are pursuing their degree at universities, universities of applied sciences (‘Fachhochschulen’), or universities of the arts (‘Kunsthochschulen’) in Germany.",
        links: [
            { text: "Boell Official Website", url: "https://www.boell.de/en/scholarships" }
        ]
    },
    {
        id: 23,
        name: "Google PhD Fellowship",
        description: "The Google PhD Fellowship Program was created to recognize outstanding graduate students doing exceptional and innovative research in areas relevant to computer science and related fields. Fellowships support promising PhD candidates of all backgrounds who seek to influence the future of technology. Google’s mission is to foster inclusive research communities and encourages people of diverse backgrounds to apply.",
        links: [
            { text: "Official Website", url: "https://research.google/outreach/phd-fellowship/" }
        ]
    },
    {
        id: 24,
        name: "Amsterdam Merit Scholarships",
        description: "The Amsterdam Merit Scholarship (AMS) is a scholarship offered by the University of Amsterdam (UvA) to talented Master’s students from outside the European Economic Area. The scholarship is awarded to students who have excellent academic records and who have been admitted to one of the Master’s programs at the UvA.",
        links: [
            { text: "Official Website", url: "https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/amsterdam-merit-scholarship/amsterdam-merit-scholarship.html" }
        ]
    },
    {
        id: 25,
        name: "SBW Berlin Scholarships",
        description: "The SBW Berlin Scholarship is a scholarship program for international students who wish to study in Berlin, Germany. The scholarship is available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "SBW Official Website", url: "https://sbw.berlin/en/sbw-berlin-scholarship/" }
        ]
    },
    {
        id: 26,
        name: "KAUST Scholarships",
        description: "King Abdulaziz University offers a Fully Funded Scholarship in Saudi Arabia for all the International Students from around the world. King Abdulaziz University is offering all the academic programs including Sciences, Engineering, Humanities, Arts, Information Technology, Business Administrations, Computer Engineering & Sciences Fields For both Masters & Ph.D.",
        details: {
            hostCountry: "Saudi Arabia",
            levels: "Undergraduate, Masters, & Ph.D.",
            programPeriod: "UG: 4yr, MS: 2yr, Ph.D: 3yr.",
            deadline: "Open All Year"
        },
        links: [
            { text: "KAUST Official Website", url: "https://admissions.kaust.edu.sa/phd-fellowship.html" }
        ]
    },
    {
        id: 27,
        name: "UNIDROIT Research Scholarships",
        description: "UNIDROIT offers a limited number of Research Scholarships to young legal scholars, particularly to postgraduate students, PhD students, and postdoctoral researchers, who are interested in conducting research on the legal instruments developed by UNIDROIT.",
        links: [
            { text: "Official Website", url: "https://www.unidroit.org/research-and-internships-2/" }
        ]
    },
    {
        id: 28,
        name: "British Council Scholarships",
        description: "The British Council offers a range of scholarships for international students who wish to study in the UK. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website (Pakistan)", url: "https://www.britishcouncil.pk/programmes/education/scholarships" }
        ]
    },
    {
        id: 29,
        name: "Asia Kakehashi Scholarship Japan",
        description: "The Asia Kakehashi Scholarship is a scholarship program that aims to foster cultural exchange between Japan and other Asian countries. The program is open to undergraduate and graduate students from Asian countries who wish to study in Japan.",
        links: [
            { text: "Official Website", url: "https://afs.org/kakehashi-program-in-japan/" }
        ]
    },
    {
        id: 30,
        name: "EIFFEL Scholarships France",
        description: "The Eiffel Excellence Scholarship Program was established by the French Ministry for Europe and Foreign Affairs to enable French higher education institutions to attract top foreign students to enroll in their master’s and PhD programs.",
        links: [
            { text: "Official Website", url: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence" }
        ]
    },
    {
        id: 31,
        name: "Swedish Institute Scholarships",
        description: "The Swedish Institute Scholarships for Global Professionals (SISGP) is a scholarship program funded by the Swedish government. The program is aimed at highly qualified professionals from selected countries who wish to study in Sweden.",
        links: [
            { text: "Official Website", url: "https://studyinsweden.se/scholarships/" }
        ]
    },
    {
        id: 32,
        name: "Holland Scholarships",
        description: "The Holland Scholarship is a scholarship program funded by the Dutch Ministry of Education, Culture, and Science. The program is aimed at international students who wish to study in the Netherlands.",
        links: [
            { text: "Official Website", url: "https://www.studyinnl.org/finances/holland-scholarship" }
        ]
    },
    {
        id: 33,
        name: "Rotary Foundation Global Study Scholarships",
        description: "The Rotary Foundation offers scholarships for students who wish to study in a foreign country. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://www.rotary.org/en/our-programs/scholarships" }
        ]
    },
    {
        id: 34,
        name: "Agha Khan Foundation International Scholarship Program",
        description: "The Agha Khan Foundation offers scholarships for students who wish to study in a foreign country. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://the.akdn/en/what-we-do/developing-human-capacity/education/international-scholarships" }
        ]
    },
    {
        id: 35,
        name: "New Zealand International Scholarships",
        description: "The New Zealand International Scholarships are awarded to international students who wish to study in New Zealand. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://www.nzscholarships.govt.nz/" }
        ]
    },
    {
        id: 36,
        name: "The King Abdulaziz Scholarships",
        description: "The King Abdulaziz Scholarships are awarded to international students who wish to study in Saudi Arabia. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://dsa-scholarships.kau.edu.sa/Default-211995-EN" }
        ]
    },
    {
        id: 37,
        name: "AAUW Fellowship USA",
        description: "The American Association of University",
        links: [
            { text: "Official Website", url: "https://www.aauw.org/resources/programs/fellowships-grants/current-opportunities/international/" }
        ]
    },
    {
        id: 38,
        name: "Schwarzman Scholarship China",
        description: "The Schwarzman Scholars Program is a highly selective, fully-funded scholarship program designed to prepare future leaders for success in a world where China plays a key global role. The program is open to students from around the world who wish to study in China.",
        links: [
            { text: "Official Website", url: "https://www.schwarzmanscholars.org/" }
        ]
    },
    {
        id: 39,
        name: "Rhodes Scholarships UK",
        description: "The Rhodes Scholarship is the oldest (first awarded in 1902) and perhaps most prestigious international scholarship program, enabling outstanding young people from around the world to study at the University of Oxford.",
        links: [
            { text: "Rhodes Trust Official Website", url: "https://www.rhodeshouse.ox.ac.uk/" }
        ]
    },
    {
        id: 40,
        name: "Erasmus Mundus Scholarship",
        description: "Erasmus Mundus is a scholarship program funded by the European Union that aims to promote excellence in higher education and research by offering scholarships to students from around the world who wish to study in Europe.",
        links: [
            { text: "Erasmus Mundus Catalogue", url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en" }
        ]
    },
    {
        id: 41,
        name: "Swiss Government Excellence Scholarships",
        description: "The Swiss Government Excellence Scholarships are awarded to international students who wish to study in Switzerland. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html" }
        ]
    },
    {
        id: 42,
        name: "Manaaki Scholarships New Zealand",
        description: "The Manaaki Scholarships are awarded to international students who wish to study in New Zealand. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://www.nzscholarships.govt.nz/en/new-zealand-scholarships-for-international-tertiary-students/apply-online-for-a-new-zealand-scholarship/" }
        ]
    },
    {
        id: 43,
        name: "Joint Japan World Bank Scholarship",
        description: "",
        links: [
            { text: "Official Website", url: "https://inquiries.worldbank.org/knowledgebase/articles/913995-joint-japan-world-bank-graduate-scholarship-progra" }
        ]
    },
    {
        id: 44,
        name: "Commonwealth Scholarships",
        description: "The Commonwealth Scholarships are awarded to international students who wish to study in the UK. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Commonwealth Scholarships Official Website", url: "https://study-uk.britishcouncil.org/scholarships-funding/commonwealth-scholarships" }
        ]
    },
    {
        id: 45,
        name: "The Swedish Institute Scholarships",
        desciption: "The Swedish Institute Scholarships for Global Professionals (SISGP) is a scholarship program funded by the Swedish government. The program is aimed at highly qualified professionals from selected countries who wish to study in Sweden.",
        links: [
            { text: "Official Website", url: "https://si.se/en/apply/scholarships/" }
        ]
    },
    {
        id: 46,
        name: "The Johnson & Johnson Scholars Program",
        description: "The Johnson & Johnson Scholars Program is a scholarship program that aims to support",
        links: [
            { text: "Official Website", url: "https://www.jnj.com/wistem2d-university-scholars" }
        ]
    },
    {
        id: 47,
        name: "KFUPM Masters and PhD Scholarships",
        description: "The King Fahd University of Petroleum and Minerals (KFUPM) offers fully-funded scholarships for international students who wish to pursue a master's or doctoral degree in Saudi Arabia.",
        links: [
            { text: "Official Website", url: "http://www.kfupm.edu.sa/deanships/dgs/Pages/en/Full-MS-PhD-Scholarships-Opportunity.aspx" }
        ]
    },
    {
        id: 48,
        name: "Hochschule Hof Scholarships",
        description: "Hochschule Hof offers scholarships for international students who wish to study in Germany. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Website", url: "https://www.hof-university.com/studying-at-hof-university/how-to-finance-your-studies.html" }
        ]
    },
    {
        id: 49,
        name: "Rosa Luxemburg Foundation Scholarships",
        description: "The Rosa Luxemburg Foundation offers scholarships for international students who wish to study in Germany. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Rosa Luxemburg Foundation Official Website", url: "https://www.rosalux.de/en/foundation/studienwerk" }
        ]
    },
    {
        id: 50,
        name: "World Bank Scholarship Program",
        description: "The World Bank Scholarship Program is a scholarship program that aims to support students from developing countries who wish to study in the US. The scholarships are available for undergraduate, master's, and doctoral students, as well as for postdoctoral researchers and faculty members.",
        links: [
            { text: "Official Program Website", url: "https://www.worldbank.org/en/programs/scholarships" }
        ]
    }
];

const exchangePrograms = [
    {
        id: 1,
        name: "Global UGRAD",
        description: "Global UGRAD is a 6 months academic exchange program that aims to foster cultural exchange by allowing students from different countries to study their whole semester in the US.",
        timeline: "Applications for UGRAD open in around September/October every year.",
        links: [
            { text: "Global UGRAD Official Website", url: "https://exchanges.state.gov/non-us/program/global-undergraduate-exchange-program-global-ugrad" },
            { text: "Global UGRAD Pakistan Website", url: "https://usefp.org/scholarships/global-ugrad.cfm" }
        ]
    },
    {
        id: 2,
        name: "SUSI (Study of The US Institutes)",
        description: "SUSI (Study in the United States) Scholarship is a program funded by the U.S. Department of State Bureau of Educational and Cultural Affairs that provides scholarships for non-U.S. citizens to study in the United States at the undergraduate level. The program aims to provide opportunities for individuals from underrepresented groups and countries with limited access to higher education to gain knowledge, skills, and leadership abilities that will help them contribute to their home communities and countries. The scholarship typically covers expenses such as tuition, airfare, room and board, and other related costs.",
        timeline: "Applications for SUSI open in around October/November every year.",
        links: [
            { text: "SUSI Official Website for Scholars", url: "https://exchanges.state.gov/non-us/program/study-us-institutes-scholars" },
            { text: "SUSI Official Website for Student Leaders", url: "https://exchanges.state.gov/non-us/program/study-us-institutes-student-leaders" },
            { text: "SUSI for Pakistani Students", url: "https://pk.usembassy.gov/education-culture/susi-student-leaders-comparative-public-policymaking-program/" }
        ]
    },
    {
        id: 3,
        name: "Hansen Leadership Institute",
        description: "The Hansen Summer Institute on Leadership and International Cooperation is a summer program for undergraduate students in the United States that focuses on global leadership and international cooperation. The program is typically held over a period of six weeks, and includes a mix of classroom instruction, workshops, and field trips. The program is designed to help students develop the skills, knowledge, and networks necessary to become effective leaders and change-makers in a globalized world. The program is open to undergraduate students from any major and any accredited college or university in the United States. It is a competitive program, and selection is based on academic achievement, leadership potential, and commitment to public service. The Hansen Summer Institute is a program of the Ralph J. Bunche International Affairs Center at Howard University in Washington, D.C.",
        links: [
            { text: "Hansen Leadership Institute Official Website", url: "https://hansenleadershipinstitute.org/" }
        ]
    },
    {
        id: 4,
        name: "Sister2Sister Culture Exchange Program",
        description: "Sister2Sister Exchange Program aims to empower Pakistani female college students to overcome cultural limitations that inhibit their participation in pursuing competitive and lucrative careers. These young women will be equipped with the educational and professional skills, confidence, and exposure essential to surmount the socio-cultural impediments inhibiting their entry and retention in the workforce and enable their contribution to Pakistan’s economy. American University and its partners, iEARN U.S. and Society for International Education implement the program.",
        links: [
            { text: "Official Website (Pakistan)", url: "https://www.sister2sister.pk/" }
        ]
    }
];

const App = () => {
    const [isScholarships, setIsScholarships] = useState(true);
    const [isExchangeProgram, setIsExchangeProgram] = useState(false)

    const handleScholarships = () => {
        setIsScholarships(true);
        setIsExchangeProgram(false);
    }

    const handleExchangeProgram = () => {
        setIsScholarships(false);
        setIsExchangeProgram(true);
    }
    return (
        <div>
            <div className="container">
                <div className="row justify-content-center roboto-thin"
                    style={{ zIndex: '111' }}>
                    <div className="py-3 mt-3">
                        <Link href="/topics" className=" fs-3 text-light p-0 m-0">
                            <BiArrowBack />
                        </Link>
                    </div>

                    <div className="col-12 my-2">
                        <button onClick={handleScholarships}
                            className={`btn btn-dark p-2 ${isScholarships ? ' active' : ''}`}> Scholarships </button>
                        <button
                            onClick={handleExchangeProgram}
                            className={`btn btn-dark mx-2 p-2 ${isExchangeProgram ? ' active' : ''}`}
                        > Exchange program </button>
                    </div>

                    {isScholarships && (
                        <>
                            <div className="col-12 mt-3">
                                <h2 className="fw-bold fs-1">Scholarship List & Info</h2>
                                <p className="mb-3">
                                    Scholarships are a great way to finance your education. They are essentially free money that you can use to pay for tuition, books, and other expenses. Scholarships are typically awarded based on merit, need, or a combination of the two. There are many different types of scholarships available, including those for academic achievement, athletic ability, community service, and more. In this article, we will provide a list of some of the most popular scholarships available to students around the world.
                                </p>
                            </div>
                            {
                                scholarships.map((scholarship) => (
                                    <div key={
                                        scholarship.id
                                    } className="col-12 gradient-color7 p-4 rounded mt-2">

                                        <h3 className="fw-bold">{scholarship.name}</h3>
                                        {scholarship.description && <p className="">{scholarship.description}</p>}
                                        {scholarship.timeline && <p><strong>Timeline:</strong> {scholarship.timeline}</p>}
                                        {scholarship.details && (
                                            <div>
                                                <p><strong>Host country:</strong> {scholarship.details.hostCountry}</p>
                                                <p><strong>Available for:</strong> {scholarship.details.levels}</p>
                                                <p><strong>Program period:</strong> {scholarship.details.programPeriod}</p>
                                                <p><strong>Deadline:</strong> {scholarship.details.deadline}</p>
                                            </div>
                                        )}
                                        <hr />
                                        {scholarship.links.map((link, index) => (
                                            <button key={index} className="btn btn-danger m-1 p-3"
                                                onClick={() => window.open(link.url, "_blank")}> {link.text} </button>
                                        ))}
                                    </div>
                                ))
                            }
                        </>
                    )}
                    {isExchangeProgram && (
                        <>
                            <div className="col-12 mt-3">
                                <h2 className="fw-bold fs-1">Exchange Programs List & Info</h2>
                                <p className="mb-3">
                                    Exchange programs are a great way to experience a new culture, learn a new language, and make new friends. They allow you to study or work in a foreign country for a period of time, typically a semester or a year. In this article, we will provide a list of some of the most popular exchange programs available to students around the world.
                                </p>
                            </div>

                            {exchangePrograms.map((program) => (
                                <div key={program.id} className="col-12 gradient-color7 p-4 rounded mt-2 ">
                                    <h2>{program.name}</h2>
                                    <div className="">
                                        {program.description && <p>{program.description}</p>}
                                        {program.timeline && <p><strong>Timeline:</strong> {program.timeline}</p>}
                                        {program.links.map((link, index) => (
                                            <button key={index} className="btn btn-danger m-1 p-3"
                                                onClick={() => window.open(link.url, "_blank")}> {link.text} </button>
                                        ))}

                                    </div>
                                </div>
                            ))}
                        </>
                    )}

                </div>
            </div>
        </div >
    );
}





export default App;
