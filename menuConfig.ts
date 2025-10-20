import { MenuConfig } from "./types";

export const menuConfig: MenuConfig = {
  topBar: [
    { label: "Students", href: "/students" },
    { label: "Prospective Student", href: "/prospective" },
    { label: "Faculty & Staff", href: "/faculty-staff" },
    { label: "IQAC", href: "/iqac" },
    { label: "SDGs", href: "/sdgs" },
    { label: "Library", href: "/library" },
    { label: "Alumni", href: "/alumni" },
    { label: "News", href: "/news" },
    { label: "Notice", href: "/notice" },
    { label: "Search", href: "/search" },
    { label: "Apply Now", href: "/admission/apply" }
  ],
  primary: [
    { label: "About Us", href: "/about" },
    { label: "Admission", href: "/admission" },
    {
      label: "Academics",
      href: "/academics",
      children: [
        {
          label: "Faculty of Arts and Social Science",
          children: [
            { label: "Department of Education", href: "/departments/education" },
            { label: "Department of English", href: "/departments/english" }
          ]
        },
        {
          label: "Faculty of Business",
          children: [
            { label: "Department of Business Administration", href: "/departments/ba" },
            { label: "Department of Agribusiness", href: "/departments/agribusiness" }
          ]
        },
        {
          label: "Faculty of Engineering and Technology",
          children: [
            { label: "Department of Civil Engineering", href: "/departments/ce" },
            { label: "Department of Computer Science and Engineering", href: "/departments/cse" },
            { label: "Department of Electrical and Electronic Engineering", href: "/departments/eee" },
            { label: "Department of Fashion Design and Technology", href: "/departments/fdt" },
            { label: "Department of Robotics and Automation Engineering", href: "/departments/rae" },
            { label: "Department of Textile Engineering", href: "/departments/te" }
          ]
        },
        {
          label: "Faculty of Health Science",
          children: [
            { label: "Department of Pharmacy", href: "/departments/pharmacy" },
            { label: "Department of Public Health", href: "/departments/public-health" }
          ]
        },
        {
          label: "Faculty of Laws",
          children: [
            { label: "Department of Laws", href: "/departments/law" }
          ]
        },
        {
          label: "Institute",
          children: [
            { label: "Skill Development Institute", href: "/institute/skill-development" }
          ]
        }
      ]
    },
    { label: "Administration", href: "/administration" },
    { label: "Research", href: "/research" },
    { label: "Campus Life", href: "/campus-life" }
  ]
};
