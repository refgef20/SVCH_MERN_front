import styled from "styled-components";
import portrait from "../../assets/images/Womanfon.jpg";
import { media } from "../../styles/media";
import Description from "./Description";
import ContInfo from "./ContInfo";

const Hero = styled.section`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4rem var(--gutter) 6rem;
  min-height: clamp(32rem, 46vw, 46rem);
  background: ${({ theme }) => theme.colors.bgDeep};
  &::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0 0 0 40%;
    background:
      linear-gradient(
        to right,
        ${({ theme }) => theme.colors.bgDeep},
        transparent 50%
      ),
      url(${portrait}) center 34% / cover no-repeat;
  }
  ${media.mobile} {
    padding-top: clamp(15rem, 79vw, 24rem);
    padding-bottom: 2rem;
    &::before {
      inset: 0 0 auto;
      height: clamp(17rem, 88vw, 27rem);
      background:
        linear-gradient(transparent 55%, ${({ theme }) => theme.colors.bgDeep}),
        url(${portrait}) center 29% / cover;
    }
  }
`;

const HeroSection = () => (
  <Hero id="woman">
    <Description tittle="Annetka.Hair" />
    <ContInfo />
  </Hero>
);

export default HeroSection;
