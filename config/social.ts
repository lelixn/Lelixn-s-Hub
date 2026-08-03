export interface SocialConfig {
  github: {
    username: string;
    url: string;
  };
  linkedin: {
    username: string;
    url: string;
  };
  email: string;
  phone?: string;
  location: string;
}

export const SOCIAL_CONFIG: SocialConfig = {
  github: {
    username: "lelienpanda",
    url: "https://github.com/lelienpanda",
  },
  linkedin: {
    username: "lelinpanda",
    url: "https://linkedin.com/in/lelinpanda",
  },
  email: "lelinpanda35@gmail.com",
  phone: "+91 7735975301",
  location: "India",
};
