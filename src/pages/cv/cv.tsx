import "./cv.css";
import { motion } from "framer-motion";
const experienceData = [

    {
        period: "2024-now, Deutsche Telekom Greece, System Architect",
        tools: "UML, Draw.IO, Wiki, Confluence, TMF, TOGAF",
        activities: (
            <ul>
                <li>Led end-to-end architecture design for BSS/OSS modernization and 5G readiness.</li>
                <li>Defined target architecture aligned with TM Forum standards and TOGAF methodology.</li>
                <li>Led end-to-end software testing and UI/UX from an architectural perspective for a domain spanning 15+ teams and over 300 employees</li>
                <li>Oversaw API integration, microservices design, and cloud-native platform adoption (Kubernetes, Kafka).</li>
                <li>Facilitated alignment between business, solution teams, and vendors (e.g., Amdocs, Ericsson).</li>
                <li>Governed architectural compliance, security, and scalability across distributed systems.</li>
                <li>Conducted workshops, ARBs, and contributed to transformation roadmaps and capability modeling.</li>
                <li>Managed architectural documentation, decision records, and backlog refinement in Agile/SAFe environment.</li>
            </ul>
        ),
    },
    {
        period: "2022-2024, Deutsche Telekom Greece, Lead Software Engineer",
        tools: "Php, Java, HTML, Javascript, CSS, Spring, AWS, VBA, bash, VSCode, MariaDB",
        activities: (
            <ul>
                <li>Transformation of legacy projects written in VBA and ASP Net in Php.</li>
                <li>Moving to target cloud application.</li>
                <li>Successfully transferred 2 projects to AWS. Made application functionality merge.</li>
            </ul>
        ),
    },
    {
        period: "2019-2022, Deutsche Telekom Greece, Software Architect, Business Analyst, Java - Consultant",
        tools: "CI/CD, JAVA SE 8, JAVA EE 6, WebSphere Application Server, Bash, Jython, Git, Gitlab, Jira/Confluence, Putty",
        activities: (
            <ul>
                <li>Software Development, Software Architecture</li>
                <li>Last Level Support</li>
                <li>Documentation creation</li>
                <li>Database creation and administration</li>
                <li>Create and update of technical documentation</li>
                <li>Introduction of CI/CD Processes</li>
            </ul>
        ),
    },
];

export default function Cv() {

    const pageVariants = {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -50 },
    };

    return (
        <motion.div
            className="p-10"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 1 }}
        >
            <div className="cvContainer">
                <h1 className="title">Curriculum Vitae</h1>
                <div className="cvHeader">
                    <div className="photo">
                        <img src="/me.png" alt="Profile Photo" />
                    </div>
                    <div className="details">
                        <h1 className="name">Aleksandr Alekseev</h1>
                        <p className="birthday">Degree: Master in Software Design</p>
                        <p className="birthday">Residence: Greece</p>
                        <p className="birthday">Location: Remote</p>
                    </div>
                </div>
                <div className="mainAbilities-cards">
                    <div className="ability-card">
                        <h2>Focus</h2>
                        <ul>
                            <li>Software architecture</li>
                            <li>Cloud architecture</li>
                            <li>Software development</li>
                        </ul>
                    </div>
                    <div className="ability-card">
                        <h2>Methods</h2>
                        <ul>
                            <li>Agile</li>
                            <li>Scrum</li>
                            <li>Waterfall</li>
                        </ul>
                    </div>
                    <div className="ability-card">
                        <h2>Soft Skills</h2>
                        <ul>
                            <li>Communication</li>
                            <li>Leadership</li>
                            <li>Teamwork</li>
                        </ul>
                    </div>
                </div>
                <div className="experience">
                    <h2>Experience</h2>
                    <div className="experience-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Period, Industry, Role</th>
                                    <th>Tools, Systems</th>
                                    <th>Activities</th>
                                </tr>
                            </thead>
                            <tbody>
                                {experienceData.map((exp, idx) => (
                                    <tr key={idx}>
                                        <td>{exp.period}</td>
                                        <td>{exp.tools}</td>
                                        <td>{exp.activities}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="experience-cards">
                        {experienceData.map((exp, idx) => (
                            <div className="exp-card" key={idx}>
                                <div className="exp-period">{exp.period}</div>
                                <div className="exp-tools">{exp.tools}</div>
                                <div className="exp-activities">{exp.activities}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}