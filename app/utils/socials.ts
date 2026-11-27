import { site } from "#shared/site";
import FacebookIcon from "~/components/icons/FacebookIcon.vue";
import InstagramIcon from "~/components/icons/InstagramIcon.vue";

// Profile spolecznosciowe z ikonami i kolorem tla serwisu.
export const socials = [
  { key: "facebook", ...site.social.facebook, icon: FacebookIcon, brandBg: "bg-facebook" },
  { key: "instagram", ...site.social.instagram, icon: InstagramIcon, brandBg: "bg-instagram-gradient" },
] as const;
