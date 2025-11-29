# Implementation Plan

- [x] 1. Diagnostic Phase - Identify UI Issues





  - Load application in browser and systematically test all requirements
  - Document specific issues found in layout, theme, interactions, and accessibility
  - Test across different viewport sizes (mobile, tablet, desktop)
  - Test both light and dark themes
  - _Requirements: 1.1-1.5, 2.1-2.4, 3.1-3.5, 4.1-4.5, 5.1-5.5, 6.1-6.5_

- [x] 2. Fix Layout Issues





- [x] 2.1 Fix header positioning and alignment

  - Verify header elements (h1, subtitle) render in correct center-top positions
  - Ensure no overlap with theme toggle button
  - Test responsive behavior on mobile
  - _Requirements: 1.1_

- [ ] 2.2 Write property test for header positioning







  - **Property 1: Header elements render in correct positions**
  - **Validates: Requirements 1.1**

- [x] 2.3 Fix input section element overlap


  - Verify label, input field, and hint text have non-overlapping bounding boxes
  - Check spacing and margins are consistent
  - Test on viewports above 320px width
  - _Requirements: 1.2_

- [ ] 2.4 Write property test for input section overlap






  - **Property 2: No element overlap in input section**
  - **Validates: Requirements 1.2**

- [x] 2.5 Fix output grid card layout


  - Ensure grid cards maintain proper gaps without overlapping
  - Verify grid-template-columns auto-fit behavior works correctly
  - Test responsive grid on mobile (1 column) and desktop (auto-fit)
  - _Requirements: 1.3_

- [ ]* 2.6 Write property test for grid card overlap
  - **Property 3: Grid cards never overlap**
  - **Validates: Requirements 1.3**

- [x] 2.7 Fix horizontal scroll on mobile


  - Ensure document body width never exceeds viewport width
  - Check all elements have proper max-width constraints
  - Verify box-sizing: border-box is applied globally
  - Test on mobile viewports (320px-640px)
  - _Requirements: 1.4_

- [ ]* 2.8 Write property test for horizontal scroll
  - **Property 4: No horizontal scroll on mobile**
  - **Validates: Requirements 1.4**


- [x] 2.9 Fix theme toggle positioning

  - Verify theme toggle is positioned in top-right corner
  - Ensure it doesn't obscure other content
  - Check z-index stacking context
  - _Requirements: 1.5_

- [x] 3. Fix Theme System Issues




- [x] 3.1 Fix dark mode color application







  - Verify all CSS custom properties update when theme toggles
  - Ensure error message styling updates in dark mode
  - Check all text, backgrounds, and UI elements use theme variables
  - _Requirements: 2.1, 2.4_

- [ ]* 3.2 Write property test for theme color updates
  - **Property 5: Theme toggle updates all colors**
  - **Validates: Requirements 2.1, 2.4**

- [x] 3.3 Fix dark mode contrast ratios


  - Verify all text meets WCAG 2.1 AA contrast requirements (4.5:1 normal, 3:1 large)
  - Test with browser DevTools contrast checker
  - Adjust colors if needed to meet accessibility standards
  - _Requirements: 2.2_

- [ ]* 3.4 Write property test for dark mode contrast
  - **Property 6: Dark mode maintains contrast**
  - **Validates: Requirements 2.2**

- [x] 3.5 Fix theme persistence


  - Verify theme preference saves to localStorage correctly
  - Test page reload restores saved theme
  - Handle edge cases (localStorage unavailable, invalid values)
  - _Requirements: 2.3_

- [ ]* 3.6 Write property test for theme persistence
  - **Property 7: Theme persistence round-trip**
  - **Validates: Requirements 2.3**
-

- [x] 4. Fix Interaction Issues





- [x] 4.1 Fix date input parsing and output display

  - Verify valid date inputs trigger output section display
  - Ensure all 8 format cards populate with correct values
  - Test with various date formats (natural language, numeric, written)
  - _Requirements: 3.1_

- [ ]* 4.2 Write property test for date input output
  - **Property 8: Valid date input shows output**
  - **Validates: Requirements 3.1**


- [x] 4.3 Fix copy button functionality

  - Verify each copy button copies the correct corresponding value
  - Test Clipboard API with error handling
  - Ensure all 8 copy buttons work independently
  - _Requirements: 3.2_

- [ ]* 4.4 Write property test for copy button
  - **Property 9: Copy button copies correct value**
  - **Validates: Requirements 3.2**


- [x] 4.5 Fix toast notification positioning

  - Verify toast appears at bottom-center with correct transform
  - Check opacity transitions and auto-dismiss timing (2.5s)
  - Test z-index ensures toast appears above all content
  - _Requirements: 3.3_

- [ ]* 4.6 Write property test for toast display
  - **Property 10: Copy action shows toast**
  - **Validates: Requirements 3.3**

- [x] 4.7 Fix download and share functionality


  - Test download button generates correct text file
  - Verify share button uses Web Share API with clipboard fallback
  - Ensure both show appropriate toast notifications
  - _Requirements: 3.4, 3.5_

- [x] 5. Fix Visual Feedback Issues





- [x] 5.1 Fix focus ring visibility


  - Verify all focusable elements show visible focus indicators
  - Ensure focus rings use theme-appropriate colors
  - Test with keyboard navigation (Tab key)
  - _Requirements: 4.1, 6.3_

- [ ]* 5.2 Write property test for focus rings
  - **Property 11: Focus shows visible ring**
  - **Validates: Requirements 4.1, 6.3**

- [x] 5.3 Fix button hover states


  - Verify all buttons show visual changes on hover
  - Check background, transform, or box-shadow changes
  - Test copy buttons, action buttons, and theme toggle
  - _Requirements: 4.2_

- [ ]* 5.4 Write property test for hover states
  - **Property 12: Hover changes button appearance**
  - **Validates: Requirements 4.2**

- [x] 5.5 Fix error message display


  - Verify error message becomes visible for invalid input
  - Ensure input has aria-invalid="true" when error shows
  - Check error styling in both light and dark modes
  - _Requirements: 4.3_

- [ ]* 5.6 Write property test for error display
  - **Property 13: Invalid input shows error**
  - **Validates: Requirements 4.3**

- [x] 5.7 Fix output card animation stagger


  - Verify each card has increasing animation-delay
  - Check stagger timing creates smooth cascade effect
  - Test animation triggers when output section shows
  - _Requirements: 4.4_

- [ ]* 5.8 Write property test for card animation stagger
  - **Property 14: Output cards animate with stagger**
  - **Validates: Requirements 4.4**

- [x] 5.9 Fix copy button success state


  - Verify copy button adds 'copied' class on click
  - Check visual feedback (color change, icon change)
  - Test state resets after timeout
  - _Requirements: 4.5_

- [ ]* 5.10 Write property test for copy success state
  - **Property 15: Copy button shows success state**
  - **Validates: Requirements 4.5**

- [x] 6. Fix Consistency Issues





- [x] 6.1 Fix spacing consistency


  - Verify all cards have uniform padding and margins
  - Check all buttons have consistent spacing
  - Ensure action buttons are evenly spaced
  - _Requirements: 5.1, 5.5_

- [ ]* 6.2 Write property test for spacing consistency
  - **Property 16: Consistent spacing across sections**
  - **Validates: Requirements 5.1, 5.5**

- [x] 6.3 Fix typography consistency


  - Verify all text elements use defined font-family consistently
  - Check font-sizes match for same semantic types
  - Test across all sections and themes
  - _Requirements: 5.2_

- [ ]* 6.4 Write property test for typography consistency
  - **Property 17: Consistent typography**
  - **Validates: Requirements 5.2**

- [x] 6.5 Fix border radius uniformity


  - Verify all cards and buttons use --border-radius variable
  - Check no hardcoded border-radius values exist
  - Ensure consistent rounded corners throughout
  - _Requirements: 5.3_

- [ ]* 6.6 Write property test for border radius
  - **Property 18: Uniform border radius**
  - **Validates: Requirements 5.3**

- [x] 6.7 Fix calculations section alignment


  - Verify labels and values align properly in grid
  - Check spacing between calculation items
  - Test responsive behavior on mobile (2 columns)
  - _Requirements: 5.4_
-

- [-] 7. Fix Accessibility Issues


- [x] 7.1 Fix keyboard tab order


  - Verify Tab key moves focus through elements in logical DOM order
  - Ensure no focus traps or skipped elements
  - Test complete keyboard navigation flow
  - _Requirements: 6.1_

- [ ]* 7.2 Write property test for tab order
  - **Property 19: Tab order is logical**
  - **Validates: Requirements 6.1**

- [x] 7.3 Fix keyboard button activation


  - Verify Enter and Space keys trigger button actions
  - Test on all buttons (copy, action, theme toggle)
  - Ensure keyboard activation matches click behavior
  - _Requirements: 6.2_

- [ ]* 7.4 Write property test for keyboard activation
  - **Property 20: Keyboard activates buttons**
  - **Validates: Requirements 6.2**

- [ ] 7.5 Fix interactive element labels
  - Verify all buttons have aria-label or aria-labelledby
  - Check input has associated label element
  - Ensure all interactive elements are properly labeled
  - _Requirements: 6.4_

- [ ]* 7.6 Write property test for element labels
  - **Property 21: Interactive elements have labels**
  - **Validates: Requirements 6.4**

- [ ] 7.7 Fix error state ARIA attributes
  - Verify input updates aria-invalid on error
  - Check error message has role="alert" and aria-live="polite"
  - Test screen reader announcements
  - _Requirements: 6.5_

- [ ]* 7.8 Write property test for error ARIA
  - **Property 22: Error states update ARIA**
  - **Validates: Requirements 6.5**

- [x] 8. Final Testing and Polish









- [x] 8.1 Run comprehensive cross-browser testing


  - Test in Chrome/Edge, Firefox, and Safari (if available)
  - Verify all fixes work across browsers
  - Document any browser-specific issues
  - _Requirements: All_

- [x] 8.2 Run accessibility audit


  - Use axe-core or similar tool to check WCAG compliance
  - Test with keyboard-only navigation
  - Test with screen reader (NVDA/JAWS/VoiceOver if available)
  - _Requirements: 6.1-6.5_

- [x] 8.3 Verify all requirements are met


  - Go through each requirement systematically
  - Test all acceptance criteria
  - Document completion status
  - _Requirements: All_

- [x] 9. Checkpoint - Ensure all tests pass





  - Ensure all tests pass, ask the user if questions arise.
