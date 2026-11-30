import { useParams } from "react-router-dom";
import { LetterByLetter } from "../../components/LetterByLetter";
import {
  ALLERGEN_DISCLAIMER,
  ALLERGEN_KEY,
  MENU_DATA,
  PRICE_NOTE,
} from "../../data/menu";

const font = (weight: number, size: string, lineHeight: string) => ({
  fontFamily: "Moche, sans-serif",
  fontWeight: weight,
  fontSize: size,
  lineHeight,
  color: "var(--text)",
});

const MenuDetailPage = () => {
  const { category } = useParams<{ category: string }>();
  const data = MENU_DATA[category ?? "appetizers"] ?? MENU_DATA["appetizers"];

  return (
    <div className="min-h-screen">
      <div className="w-full pb-0 pt-24 text-center">
        <h1 className="heading mx-auto mb-4 max-w-[378px] text-center">
          <LetterByLetter lines={data.titleLines} align="center" />
        </h1>

        {data.image ? (
          <div className="mx-auto mb-0 grid w-full max-w-[1400px] grid-cols-1 items-start lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:pb-0">
            <p className="hidden lg:block base-text mx-auto max-w-[303px] text-center lg:mt-[35%] lg:px-2">
              <LetterByLetter lines={data.leftText} align="center" />
            </p>

            <div className="flex justify-center leading-none md:justify-self-center">
              <img
                src={data.image}
                alt={data.title}
                width={504}
                height={492}
                className="max-w-[504px] max-w-full object-cover object-[center_20]"
                style={{ height: `${data.imageHeight ?? 492}px` }}
              />
            </div>

            <p className="lg:block hidden base-text mx-auto max-w-[303px] text-center lg:mt-[35%]">
              <LetterByLetter lines={data.rightText} align="center" />
            </p>
          </div>
        ) : (
          <p className="base-text mx-auto mt-6 max-w-[420px] px-6 text-center">
            <LetterByLetter lines={[...data.leftText, ...data.rightText]} align="center" />
          </p>
        )}
      </div>

      <div className="w-full flex flex-col items-center py-10">
        <h2 className="heading mb-16 px-6">
          <LetterByLetter lines={[data.sectionTitle]} align="center" />
        </h2>

        <div className="w-[85%] border-t border-[#FCF7F5] mb-10"></div>

        <div className="flex flex-col items-center w-full max-w-[680px] px-6">
          {data.sections.map((sec, secIdx) => {
            const startsGroup = !!sec.group && sec.group !== data.sections[secIdx - 1]?.group;
            return (
              <div key={`${sec.group ?? ""}-${sec.section}-${secIdx}`} className="w-full mb-10">
                {startsGroup && (
                  <div className="mb-8 text-center">
                    <h3 style={{ ...font(300, "30px", "110%"), opacity: 0.9 }}>{sec.group}</h3>
                    {sec.groupNote && (
                      <p className="mt-2" style={{ ...font(300, "12px", "140%"), letterSpacing: "0.08em", opacity: 0.7 }}>
                        {sec.groupNote}
                      </p>
                    )}
                  </div>
                )}

                {sec.section ? (
                  <h3 className="text-center mb-2" style={{ ...font(300, "24px", "100%"), opacity: 0.85 }}>
                    {sec.section}
                  </h3>
                ) : null}
                {(sec.price || sec.note) && (
                  <p className="text-center mb-4" style={{ ...font(300, "12px", "140%"), letterSpacing: "0.08em", opacity: 0.7 }}>
                    {[sec.price, sec.note].filter(Boolean).join(" · ")}
                  </p>
                )}

                <ul className="flex flex-col w-full">
                  {sec.items.map((item, idx) => (
                    <li key={`${item.name}-${idx}`} className={`flex flex-col ${sec.compact ? "mb-2" : "mb-3"}`}>
                      <div
                        className="flex justify-between gap-4"
                        style={sec.compact ? font(400, "15px", "150%") : font(400, "16px", "200%")}
                      >
                        <span className="flex-1">
                          {item.name}
                          {item.allergens && (
                            <span className="ml-2 whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 300, opacity: 0.7 }}>
                              ({item.allergens})
                            </span>
                          )}
                        </span>
                        {item.price && <span className="flex-shrink-0 text-right">{item.price}</span>}
                      </div>
                      {item.description && (
                        <span style={{ ...font(300, "14px", "140%"), display: "block", maxWidth: "75%" }}>
                          {item.description}
                        </span>
                      )}
                      {item.extra && (
                        <span className="mt-1" style={{ ...font(400, "13px", "140%"), display: "block" }}>
                          {item.extra}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {data.showFoodFooter && (
            <div className="w-full mt-4 pt-8 border-t border-current/20 text-center" style={{ color: "var(--text)" }}>
              <h3 className="mb-4" style={{ ...font(300, "20px", "100%"), opacity: 0.85 }}>Allergen Key</h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-left mb-4" style={font(300, "12px", "150%")}>
                {ALLERGEN_KEY.map(({ code, label }) => (
                  <li key={code}>
                    <strong style={{ fontWeight: 400 }}>{code}</strong> {label}
                  </li>
                ))}
              </ul>
              <p className="mb-4" style={{ ...font(300, "12px", "150%"), opacity: 0.8 }}>{ALLERGEN_DISCLAIMER}</p>
              <p style={{ ...font(300, "12px", "150%"), opacity: 0.8 }}>{PRICE_NOTE}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuDetailPage;
