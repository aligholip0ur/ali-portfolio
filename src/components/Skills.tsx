import {
  Zap,
  Palette,
  Code2,
  ServerCog,
  BriefcaseBusiness,
} from "lucide-react";

import Section from "./Section";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

import SkillCard from "./SkillCard";
import { useTranslations } from "next-intl";

export default function Skills() {
  const t = useTranslations();

  return (
    <Section className="p-6 md:pt-[140px] pt-[85px]" id="skills">
      <Card className="!gap-2 md:!gap-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-400 dark:to-purple-500">
            <Zap className="text-gray-700 dark:text-gray-200" />
            {t("skills")}
          </CardTitle>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Frontend */}
          <SkillCard
            CardBg="bg-[#E3F2FD]"
            Cardtitle={t("frontend")}
            Carddecription="React, Next.js, TypeScript, JavaScript, Redux Toolkit, RTK Query, Zustand, Tailwind CSS, Bootstrap, Module Federation, Micro Frontends, Vite, Git"
            Cardskillpercentage={85}
            CardIcone={<Code2 className="inline-block text-[#1976D2]" />}
          />

          {/* Product Management */}
          <SkillCard
            CardBg="bg-[#FFF3E0]"
            Cardtitle={t("productmanagement")}
            Carddecription={t("productmanagementSkills")}
            Cardskillpercentage={70}
            CardIcone={
              <BriefcaseBusiness className="inline-block text-[#EF6C00]" />
            }
          />

          {/* UI / UX */}
          <SkillCard
            CardBg="bg-[#EDE7F6]"
            Cardtitle={t("uiux")}
            Carddecription="Figma, Wireframing, Prototyping, UI Components, Responsive Design, Design Systems"
            Cardskillpercentage={60}
            CardIcone={<Palette className="inline-block text-[#512DA8]" />}
          />

          {/* Backend */}
          <SkillCard
            CardBg="bg-[#E8F5E9]"
            Cardtitle={t("backend")}
            Carddecription="ASP.NET MVC, C#, PHP, MySQL, SQL Server, Supabase, REST API Integration"
            Cardskillpercentage={40}
            CardIcone={<ServerCog className="inline-block text-[#2E7D32]" />}
          />
        </CardContent>
      </Card>
    </Section>
  );
}
