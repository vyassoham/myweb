import React from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  as?: "h2" | "h3";
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
  as = "h2",
}: SectionHeadingProps) {
  const Tag = as;
  return (
    <div className="section-heading">
      <div className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span>{eyebrow}</span>
      </div>
      <Tag className="section-title" id={id}>
        {title}
      </Tag>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}
