import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';

export function useResumeExperienceMeasurement({
  entries,
  sectionRef,
  measureTimelineRef,
  measureCompactTimelineRef,
  initialEntryCount = 2,
}) {
  const expanded = ref(true);
  const measurementReady = ref(false);
  const collapsedEntryCount = ref(initialEntryCount);
  const isStackedLayout = ref(false);
  const overflowsTarget = ref(false);
  const hasManualState = ref(false);
  const visibleEntries = computed(() => {
    if (!measurementReady.value) {
      return entries.value;
    }

    if (expanded.value) {
      return entries.value;
    }

    if (isStackedLayout.value) {
      return entries.value.slice(0, collapsedEntryCount.value).map((entry) => ({
        ...entry,
        points: [],
      }));
    }

    return entries.value.slice(0, initialEntryCount);
  });
  const showToggle = computed(
    () =>
      (!measurementReady.value && entries.value.length > initialEntryCount) ||
      (isStackedLayout.value
        ? overflowsTarget.value
        : entries.value.length > initialEntryCount && overflowsTarget.value) ||
      hasManualState.value
  );

  let resizeObserver;
  let measureFrame = 0;

  const getSidebar = () =>
    sectionRef.value
      ?.closest('.resume-content-grid')
      ?.querySelector('.resume-sidebar');

  const getEducationSection = () =>
    sectionRef.value
      ?.closest('.resume-content-grid')
      ?.querySelector('.resume-education');

  const measureExperience = () => {
    if (typeof window === 'undefined') {
      return;
    }

    if (measureFrame) {
      cancelAnimationFrame(measureFrame);
    }

    measureFrame = requestAnimationFrame(() => {
      measureFrame = 0;

      const section = sectionRef.value;
      const timeline = measureTimelineRef.value;
      const compactTimeline = measureCompactTimelineRef.value;
      const sidebar = getSidebar();
      const education = getEducationSection();
      const heading = section?.querySelector('.page-section-head');
      const useEducationHeight =
        window.matchMedia('(max-width: 900px)').matches;
      isStackedLayout.value = useEducationHeight;
      const reference = useEducationHeight ? education : sidebar;

      if (!section || !timeline || !reference || !heading) {
        measurementReady.value = true;
        return;
      }

      const sectionStyle = getComputedStyle(section);
      const headingStyle = getComputedStyle(heading);
      const sectionChromeHeight =
        Number.parseFloat(sectionStyle.paddingTop) +
        Number.parseFloat(sectionStyle.borderTopWidth) +
        heading.getBoundingClientRect().height +
        Number.parseFloat(headingStyle.marginBottom) +
        Number.parseFloat(sectionStyle.paddingBottom) +
        Number.parseFloat(sectionStyle.borderBottomWidth);
      const fullHeight =
        sectionChromeHeight + timeline.getBoundingClientRect().height;
      const referenceHeight = reference.getBoundingClientRect().height;
      const fitsReference = fullHeight <= referenceHeight + 1;

      overflowsTarget.value = !fitsReference;

      if (useEducationHeight && !fitsReference) {
        const items = compactTimeline
          ? [...compactTimeline.querySelectorAll('.resume-timeline__item')]
          : [...timeline.querySelectorAll('.resume-timeline__item')];
        const timelineStyle = getComputedStyle(compactTimeline || timeline);
        const itemGap = Number.parseFloat(timelineStyle.rowGap) || 0;
        const rootFontSize =
          Number.parseFloat(
            getComputedStyle(document.documentElement).fontSize
          ) || 16;
        const toggleSpace = rootFontSize * (2.75 + 0.85 + 1.25);
        const availableTimelineHeight =
          referenceHeight - sectionChromeHeight - toggleSpace;
        let usedHeight = 0;
        let visibleCount = 0;

        for (const item of items) {
          const itemHeight = item.getBoundingClientRect().height;
          const nextHeight =
            usedHeight + (visibleCount ? itemGap : 0) + itemHeight;

          if (nextHeight > availableTimelineHeight + 1) {
            break;
          }

          usedHeight = nextHeight;
          visibleCount += 1;
        }

        collapsedEntryCount.value = Math.max(1, visibleCount);
      } else {
        collapsedEntryCount.value = initialEntryCount;
      }

      if (!hasManualState.value) {
        expanded.value = fitsReference;
      }

      measurementReady.value = true;
    });
  };

  const toggleExpanded = () => {
    hasManualState.value = true;
    const wasExpanded = expanded.value;
    expanded.value = !wasExpanded;

    if (!wasExpanded) {
      return;
    }

    nextTick(() => {
      const section = sectionRef.value;

      if (!section || typeof window === 'undefined') {
        return;
      }

      const stickyHeader = document.querySelector('.app-header');
      const headerHeight = stickyHeader?.getBoundingClientRect().height || 0;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      window.scrollTo({
        top: Math.max(0, sectionTop - headerHeight - 12),
        left: window.scrollX,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    });
  };

  watch(entries, measureExperience, { flush: 'post' });

  onMounted(() => {
    measureExperience();

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measureExperience);

      const section = sectionRef.value;
      const sidebar = getSidebar();
      const education = getEducationSection();

      if (section) resizeObserver.observe(section);
      if (sidebar) resizeObserver.observe(sidebar);
      if (education) resizeObserver.observe(education);
      if (measureTimelineRef.value) {
        resizeObserver.observe(measureTimelineRef.value);
      }
      if (measureCompactTimelineRef.value) {
        resizeObserver.observe(measureCompactTimelineRef.value);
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
    measurementReady,
    collapsedEntryCount,
    isStackedLayout,
    visibleEntries,
    showToggle,
    hasManualState,
    toggleExpanded,
  };
}
