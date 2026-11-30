import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

export function useResumeExperienceMeasurement({
  entries,
  sectionRef,
  measureTimelineRef,
  initialEntryCount = 2,
}) {
  const expanded = ref(true);
  const overflowsSidebar = ref(false);
  const hasManualState = ref(false);
  const visibleEntries = computed(() =>
    expanded.value ? entries.value : entries.value.slice(0, initialEntryCount)
  );
  const showToggle = computed(
    () =>
      entries.value.length > initialEntryCount &&
      (overflowsSidebar.value || hasManualState.value)
  );

  let resizeObserver;
  let measureFrame = 0;

  const getSidebar = () =>
    sectionRef.value
      ?.closest('.resume-content-grid')
      ?.querySelector('.resume-sidebar');

  const measureExperience = () => {
    if (measureFrame) {
      cancelAnimationFrame(measureFrame);
    }

    measureFrame = requestAnimationFrame(() => {
      measureFrame = 0;

      const section = sectionRef.value;
      const timeline = measureTimelineRef.value;
      const sidebar = getSidebar();
      const heading = section?.querySelector('.page-section-head');

      if (!section || !timeline || !sidebar || !heading) {
        return;
      }

      const sectionStyle = getComputedStyle(section);
      const headingStyle = getComputedStyle(heading);
      const fullHeight =
        Number.parseFloat(sectionStyle.paddingTop) +
        Number.parseFloat(sectionStyle.borderTopWidth) +
        heading.getBoundingClientRect().height +
        Number.parseFloat(headingStyle.marginBottom) +
        timeline.getBoundingClientRect().height +
        Number.parseFloat(sectionStyle.paddingBottom) +
        Number.parseFloat(sectionStyle.borderBottomWidth);
      const fitsBesideSidebar =
        fullHeight <= sidebar.getBoundingClientRect().height + 1;

      overflowsSidebar.value = !fitsBesideSidebar;

      if (!hasManualState.value) {
        expanded.value = fitsBesideSidebar;
      }
    });
  };

  const toggleExpanded = () => {
    hasManualState.value = true;
    expanded.value = !expanded.value;
  };

  watch(entries, measureExperience, { flush: 'post' });

  onMounted(() => {
    measureExperience();

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measureExperience);

      const section = sectionRef.value;
      const sidebar = getSidebar();

      if (section) resizeObserver.observe(section);
      if (sidebar) resizeObserver.observe(sidebar);
      if (measureTimelineRef.value) {
        resizeObserver.observe(measureTimelineRef.value);
      }
    }
  });

  onBeforeUnmount(() => {
    resizeObserver?.disconnect();

    if (measureFrame) {
      cancelAnimationFrame(measureFrame);
    }
  });

  return {
    expanded,
    visibleEntries,
    showToggle,
    toggleExpanded,
  };
}
