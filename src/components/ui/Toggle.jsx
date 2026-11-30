import styled from "styled-components";

// On/off switch. Purely visual: the row around it handles the click, so the
// whole row is one big target like on the console.
export const Toggle = ({ on }) => (
  <Track $on={on} aria-hidden="true" data-toggle={on ? "on" : "off"}>
    <Knob $on={on} />
  </Track>
);

const Track = styled.span`
  position: relative;
  display: inline-block;
  flex-shrink: 0;
  width: 52px;
  height: 30px;
  border-radius: 999px;
  background: ${({ $on }) => ($on ? "var(--accent)" : "var(--toggle-off)")};
  transition: background 0.2s ease;
`;

const Knob = styled.span`
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  transform: translateX(${({ $on }) => ($on ? "22px" : "0")});
  /* Slight overshoot, like the console's switches. */
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
`;
