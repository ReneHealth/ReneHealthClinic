export const SERVICE_OPTIONS = [
  "General Inquiry",
  "Counselling",
  "Physical Health",
  "Kids & Play Therapy",
  "Insurance Question",
];

export function toPractitioners(
  categories: { label: string; members: { name: string }[] }[],
) {
  return categories.flatMap((category) =>
    category.members.map((member) => ({
      name: member.name,
      service:
        SERVICE_OPTIONS.find((option) =>
          category.label
            .toLowerCase()
            .includes(option.split(" ")[0].toLowerCase()),
        ) ?? "Physical Health",
    })),
  );
}
