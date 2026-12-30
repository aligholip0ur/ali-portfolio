
import {
  Code,
  Briefcase,
  ExternalLink,
  Users,
  CalendarDays,
  Building2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import Section from "./Section";
import DownloadButton from "./DownLoadBottom";
import { useTranslations } from "next-intl";

interface Experience {
  title: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  clients: string[];
  category: string;
}

const SkillBadge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 text-xs md:text-sm font-medium transition-colors hover:bg-blue-200 dark:hover:bg-blue-800/70">
    {children}
  </span>
);

const About: React.FC = () => {
  const t = useTranslations();

  const experiences = t.raw("experiences") as Experience[];

  return (
    <Section
      id="about"
      className="flex flex-col gap-6 p-6 pt-[80px] justify-center items-center"
    >
      <div className="w-full flex flex-col gap-6">

        {/* About Me */}
        <Card className="!gap-3">
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-3 text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-400 dark:to-purple-500">
              <div className="flex items-center gap-2">
                <Code className="shrink-0 text-gray-700 dark:text-gray-200" />
                <span>{t("aboutme")}</span>
              </div>

              <DownloadButton />
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col gap-4">
              <p className="text-base md:text-lg leading-8 text-gray-700 dark:text-gray-300">
                {t("abouttext")}
              </p>

              <p className="text-base md:text-lg leading-8 text-gray-700 dark:text-gray-300">
                {t("abouttext2")}
              </p>

              {/* Experience Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                <div className="flex items-center gap-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 p-4">
                  <Code className="text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {t("frontendExperience")}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t("frontendExperienceYears")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 p-4">
                  <Users className="text-purple-600 dark:text-purple-400 shrink-0" />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {t("productExperience")}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t("productExperienceYears")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Work Experience */}
        <Card className="!gap-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-400 dark:to-purple-500">
              <Briefcase className="text-gray-700 dark:text-gray-200 shrink-0" />
              {t("workexperience")}
            </CardTitle>
          </CardHeader>

          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
              >
                {/* Job Title */}
                <div className="flex items-start gap-2">
                  <Building2 className="mt-1 text-gray-600 dark:text-gray-300 shrink-0" />

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {experience.title}
                    </h3>

                    <span className="inline-block mt-2 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1">
                      {experience.category}
                    </span>
                  </div>
                </div>

                {/* Period */}
                <CardDescription className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <CalendarDays className="w-4 h-4" />
                  {experience.period}
                </CardDescription>

                {/* Description */}
                <p className="text-sm md:text-base leading-7 text-gray-700 dark:text-gray-300">
                  {experience.description}
                </p>

                {/* Responsibilities */}
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">
                    {t("responsibilities")}
                  </h4>

                  <ul className="list-disc list-inside space-y-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                    {experience.responsibilities.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Clients */}
                {experience.clients.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">
                      {t("clients")}
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {experience.clients.map((client, i) => (
                        <SkillBadge key={i}>{client}</SkillBadge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technologies */}
                {experience.technologies.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">
                      {t("toolsused")}
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((technology, i) => (
                        <SkillBadge key={i}>{technology}</SkillBadge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};

export default About;
