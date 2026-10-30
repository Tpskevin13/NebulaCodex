import { Box, Text, useInput } from "ink";
import { C } from "./theme.js";

/**
 * Herramientas para las que no se ofrece "permitir siempre": un permiso general para ejecutar cualquier
 * comando de shell equivale a quitar la aprobación para el resto de la sesión.
 */
const NO_ALWAYS = new Set(["run_command"]);

export function Approval({
  name,
  desc,
  onAnswer,
}: {
  name: string;
  desc: string;
  onAnswer: (v: "yes" | "always" | "no") => void;
}) {
  const canAlways = !NO_ALWAYS.has(name);
  useInput((input) => {
    const c = input.toLowerCase();
    // Enter ya no aprueba: un Enter tecleado para enviar un mensaje podía caer justo cuando aparecía esta
    // ventana y autorizar un comando sin haberlo leído. Hay que elegir con una tecla explícita.
    if (c === "y") onAnswer("yes");
    else if (c === "a" && canAlways) onAnswer("always");
    else if (c === "n") onAnswer("no");
  });
  return (
    <Box
      flexDirection="column"
      borderStyle="round"
      borderColor={C.yellow}
      paddingX={1}
      marginTop={1}
    >
      <Text color={C.yellow} bold>
        ⚡ Permiso requerido
      </Text>
      <Text>
        <Text color={C.cyan}>{name}</Text> <Text color={C.text}>{desc}</Text>
      </Text>
      <Text color={C.dim}>
        <Text color={C.green}>[y]</Text> permitir ·{" "}
        {canAlways ? (
          <>
            <Text color={C.green}>[a]</Text> permitir siempre ·{" "}
          </>
        ) : null}
        <Text color={C.red}>[n]</Text> rechazar · Esc detener
      </Text>
    </Box>
  );
}
