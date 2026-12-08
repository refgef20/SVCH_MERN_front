import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { setActive } from "../../slices/FavorSlice";
import { useDispatch, useSelector } from "react-redux";
import { Favors } from "../../App";
import { RootState } from "../../store";
import { Button } from "../ui";

const Categories = styled.div`
  display: grid;
  gap: 0.6rem;
`;

const Category = styled(Button)`
  justify-content: space-between;
  padding: 0.85rem 1rem;
  text-align: left;
  border-color: var(--border);
  &::after {
    content: "+";
    font-size: 1.25rem;
  }
  &[aria-pressed="true"]::after {
    content: "−";
  }
`;

const Menu = ({ favors }: Favors) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const activeCat = useSelector(
    (state: RootState) => state.catalServ.activeCat,
  );

  return (
    <Categories>
      {favors.map((fav) => {
        const active = activeCat === t(fav.favor);
        return (
          <Category
            key={fav.favor}
            aria-pressed={active}
            $variant={active ? "accent" : "outline"}
            onClick={() => dispatch(setActive(t(fav.favor)))}
          >
            {t(fav.favor)}
          </Category>
        );
      })}
    </Categories>
  );
};

export default Menu;
