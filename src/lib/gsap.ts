import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Flip);

CustomEase.create('out-expo', '0.16, 1, 0.3, 1');
CustomEase.create('io', '0.76, 0, 0.24, 1');

gsap.defaults({ ease: 'out-expo', duration: 1.05 });

export { gsap, ScrollTrigger, SplitText, Flip };
