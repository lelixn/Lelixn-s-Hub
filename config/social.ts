export interface SocialConfig {
  github: {
    username: string;
    url: string;
  };
  linkedin: {
    username: string;
    url: string;
  };
  hashnode: {
    username: string;
    url: string;
  };
  portfolio: {
    url: string;
  };
  email: string;
  phone?: string;
  location: string;
}

export const SOCIAL_CONFIG: SocialConfig = {
  github: {
    username: "lelixn",
    url: "https://github.com/lelixn",
  },
  linkedin: {
    username: "lelinpanda",
    url: "https://linkedin.com/in/lelinpanda",
  },
  hashnode: {
    username: "lelinpanda",
    url: "https://hashnode.com/@lelinpanda",
  },
  portfolio: {
    url: "https://lelinpanda.dev",
  },
  email: "lelinpanda35@gmail.com",
  phone: "+91 7735975301",
  location: "Bhubaneswar, India",
};
