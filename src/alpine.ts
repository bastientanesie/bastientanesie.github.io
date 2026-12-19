import type { Alpine } from "alpinejs";
import { toSearchText } from "./lib/search-text";

export default (alpine: Alpine): void => {
  alpine.data("tagFilter", () => ({
    query: "",
    filterClasses: { invisible: false },
    isMatching(): boolean {
      const tag = this.$el.dataset.tag ?? "";
      return tag.includes(toSearchText(this.query.trim()));
    },
  }));
};
