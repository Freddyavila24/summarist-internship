import { BiCrown } from "react-icons/bi";
import { BsStarFill, BsStarHalf } from "react-icons/bs";
import { RiLeafLine } from "react-icons/ri";

const numbers = [
  {
    id: 1,
    icon: <BiCrown />,
    title: "3 Million",
    description: "Downloads on all platforms",
    iconClass: "numbers__icon",
  },
  {
    id: 2,
    icon: (
      <>
        <BsStarFill />
        <BsStarHalf />
      </>
    ),
    title: "4.5 Stars",
    description: "Average ratings on iOS and Google Play",
    iconClass: "numbers__icon numbers__star--icon",
  },
  {
    id: 3,
    icon: <RiLeafLine />,
    title: "97%",
    description: "Of Summarist members create a better reading habit",
    iconClass: "numbers__icon",
  },
];

export default function Numbers() {
  return (
    <section id="numbers">
      <div className="container">
        <div className="row">
          <div className="section__title">Start growing with Summarist now</div>

          <div className="numbers__wrapper">
            {numbers.map((number) => (
              <div className="numbers" key={number.id}>
                <div className={number.iconClass}>{number.icon}</div>

                <div className="numbers__title">{number.title}</div>

                <div className="numbers__sub--title">{number.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
