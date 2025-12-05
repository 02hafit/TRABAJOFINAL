
import { Module, BiosMenu, Ticket } from './types';

// --- DATASET: LESSONS & CONTENT ---

export const MODULES: Module[] = [
  {
    id: 'mod1',
    title: 'Módulo 1: Requerimientos de SO',
    description: 'CPU, RAM, TPM y evolución de Windows/Linux.',
    lessons: [
      {
        id: 'l1-1',
        title: 'Conceptos Base de Hardware',
        xpReward: 100,
        content: `
### Arquitectura y Componentes
Para entender los requerimientos, primero tenemos que conocer los componentes clave del computador:

*   **CPU (Procesador):** El cerebro del equipo. Se mide en GHz y Núcleos. Clave: Arquitectura x86 (32 bits, obsoleta en gama alta) vs x64 (64 bits, estándar actual).
*   **RAM (Memoria):** Espacio de trabajo temporal. Más RAM = más programas abiertos.
*   **Almacenamiento:** HDD (disco duro mecánico, lento) vs SSD (estado sólido, rápido). El Sistema Operativo vive aquí.
*   **GPU (Gráfica):** Procesa la imagen. Importante para que la interfaz se vea fluida y para juegos.

### Tabla Comparativa de Requerimientos Mínimos

| Sistema Operativo | CPU | RAM | Almacenamiento | Notas Clave |
| :--- | :--- | :--- | :--- | :--- |
| **Windows XP** | 233 MHz | 64 MB | 1.5 GB | Obsoleto. Inseguro. Sin soporte HTTPS moderno. |
| **Windows 7** | 1 GHz | 1 GB (x86) / 2 GB (x64) | 16 GB / 20 GB | Un clásico. Soporte finalizado en 2020. |
| **Windows 8 / 8.1** | 1 GHz (PAE, NX, SSE2) | 1 GB / 2 GB | 16 GB / 20 GB | Introdujo la interfaz Metro. Casi igual a Win 7. |
| **Windows 10** | 1 GHz | 1 GB / 2 GB | 16 GB / 20 GB | Estándar actual en empresas. Requiere DirectX 9. |
| **Windows 11** | 1 GHz (2 Cores) | 4 GB | 64 GB | **Requiere TPM 2.0 y Secure Boot.** |
| **Ubuntu 22.04 LTS** | 2 GHz (Dual Core) | 4 GB | 25 GB | Linux moderno. Requiere más que XP pero es muy estable y seguro. |

**Nota:** Windows 11 sacó de la lista a procesadores antiguos (Intel 7ma gen hacia atrás y Ryzen 1ra gen).
        `
      },
      {
        id: 'l1-2',
        title: 'El salto a Windows 11: TPM 2.0',
        xpReward: 150,
        content: `
### ¿Por qué requerimientos tan estrictos?
Windows 11 introdujo barreras de seguridad por hardware obligatorias para proteger el equipo.

1.  **TPM 2.0 (Trusted Platform Module):** Un chip criptográfico que guarda claves de encriptación. Protege contra ataques de firmware y ransomware.
2.  **Secure Boot (Arranque Seguro):** Impide que cargue software malicioso (rootkits) antes que el Sistema Operativo.
3.  **VBS (Seguridad Basada en Virtualización):** Usa virtualización para aislar procesos de memoria críticos.

Si usted intenta instalar W11 en un computador viejo sin TPM, el instalador se va a bloquear.
        `
      },
      {
        id: 'l1-3',
        title: 'Cómo ver sus especificaciones',
        xpReward: 50,
        content: `
### Ver qué tiene su equipo
No necesita programas raros, Windows ya le dice todo.

1.  Oprima **Tecla Windows + R**.
2.  Escriba \`msinfo32\` y oprima Enter.
3.  Ahí le sale "Resumen del sistema": Procesador, RAM instalada, Modo de BIOS (UEFI o Heredado) y Estado de arranque seguro.

### Ver aplicaciones instaladas
1.  Vaya a **Inicio > Configuración (la tuerca) > Aplicaciones**.
2.  Ahí sale la lista de todo lo que está instalado. Sirve para borrar basura que pone lento el PC.
        `
      }
    ]
  },
  {
    id: 'mod2',
    title: 'Módulo 2: Controladores (Drivers)',
    description: 'Gestión de hardware y Administrador de Dispositivos.',
    lessons: [
      {
        id: 'l2-1',
        title: '¿Qué es un Driver?',
        simulatorId: 'sim-devman',
        xpReward: 200,
        content: `
### El Traductor del Hardware
Un **Driver (Controlador)** es un pequeño software que le dice al Sistema Operativo cómo usar una parte física específica. Sin el driver de audio, los parlantes no suenan. Sin el de video, la pantalla se ve lenta y pixelada.

### Cómo entrar al Administrador de Dispositivos
Es la herramienta sagrada del técnico.

**Método Rápido:**
1.  Click derecho en el botón de **Inicio** (o Windows + X).
2.  Seleccione **Administrador de Dispositivos**.

**Método Clásico:**
1.  Windows + R.
2.  Escriba \`devmgmt.msc\` y Enter.

### Estados comunes
*   **OK:** Icono normal.
*   **Warning (Triángulo amarillo):** Conflicto o driver dañado.
*   **Desconocido:** Windows no sabe qué es esa vaina.
        `
      }
    ]
  },
  {
    id: 'mod3',
    title: 'Módulo 3: Almacenamiento',
    description: 'Particiones MBR/GPT y Administración de Discos.',
    lessons: [
      {
        id: 'l3-1',
        title: 'Estructura del Disco',
        simulatorId: 'sim-disk',
        xpReward: 200,
        content: `
### Tablas de Partición: MBR vs GPT
Antes de usar un disco duro o SSD, debemos inicializarlo.
*   **MBR (Master Boot Record):** El viejo. Máximo 4 particiones primarias. Límite de 2TB por disco.
*   **GPT (GUID Partition Table):** El moderno. Obligatorio para **UEFI** y Windows 11.

### Administrador de Discos (Disk Management)
Aquí es donde usted crea particiones sin formatear todo el PC.

**Cómo abrirlo:**
1.  Windows + X.
2.  Seleccione **Administración de Discos**.
3.  O comando rápido: \`diskmgmt.msc\`.

Aquí verá las barras azules (particiones sanas) y negras (espacio no asignado).
        `
      }
    ]
  },
  {
    id: 'mod7',
    title: 'Módulo 7: Mesa de Ayuda',
    description: 'Atención al cliente y diagnóstico.',
    lessons: [
      {
        id: 'l7-1',
        title: 'Protocolo de Atención',
        simulatorId: 'sim-helpdesk',
        xpReward: 300,
        content: `
### No sea un robot, sea un técnico
Cuando atienda un ticket, no corra a formatear. Hable con el usuario (cliente).

1.  **Salude:** "Buenos días, habla con Soporte Técnico".
2.  **Indague:** "¿Desde cuándo falla?", "¿Instaló algo nuevo?", "¿Se fue la luz?".
3.  **Diagnostique:** Basado en lo que le dicen, proponga una solución.
        `
      }
    ]
  }
];

// --- BIOS DATA ---

export const BIOS_DATA: BiosMenu[] = [
  {
    title: 'Main',
    items: [
      { label: 'System Date', value: '01/01/2010', description: 'Configurar fecha del sistema', risk: 'low', type: 'action' }, // Wrong date initially
      { label: 'System Time', value: '00:00:00', description: 'Configurar hora del sistema', risk: 'low', type: 'action' },
      { label: 'BIOS Version', value: 'v2.40.1', description: 'Solo lectura', risk: 'low', type: 'action' },
    ]
  },
  {
    title: 'Advanced',
    items: [
      { 
        label: 'Intel Virtualization Tech', 
        value: false, 
        description: 'Activa VT-x. Necesario para VMs de 64-bits en VirtualBox.', 
        risk: 'medium', 
        type: 'toggle' 
      },
      { label: 'SATA Mode', value: 'AHCI', options: ['AHCI', 'IDE', 'RAID'], description: 'Protocolo de almacenamiento.', risk: 'high', type: 'select' }
    ]
  },
  {
    title: 'Boot',
    items: [
      { label: 'Boot Option #1', value: 'Windows Boot Manager', options: ['Windows Boot Manager', 'USB Kingston', 'CD/DVD', 'Network'], description: 'Dispositivo primario de arranque.', risk: 'medium', type: 'select' },
      { label: 'Secure Boot', value: false, description: 'Evita bootloaders no autorizados.', risk: 'high', type: 'toggle' }
    ]
  },
  {
    title: 'Exit',
    items: [
      { label: 'Save Changes and Reset', value: 'Enter', description: 'Reiniciar guardando cambios.', risk: 'low', type: 'action' }
    ]
  }
];

// --- HELP DESK TICKETS (CHAT STYLE) ---

export const HELP_DESK_TICKETS: Ticket[] = [
  {
    id: 't1',
    subject: 'PC Muy Lento',
    description: 'El computador se demora una eternidad en prender y abrir Chrome.',
    category: 'Hardware',
    priority: 'Medium',
    status: 'Open',
    minLevel: 1,
    startNodeId: 'start',
    dialogueTree: {
        'start': {
            id: 'start',
            speaker: 'Client',
            text: 'Buenas, necesito ayuda. Este computador está imposible, se demora como 10 minutos en arrancar.',
            options: [
                { id: 'opt1', text: '¿Buenos días. Desde hace cuánto presenta la falla?', nextId: 'since_when' },
                { id: 'opt2', text: 'Eso es virus. Toca formatear de una.', nextId: 'format_fail' }
            ]
        },
        'since_when': {
            id: 'since_when',
            speaker: 'Client',
            text: 'Desde siempre ha sido lento, pero ultimamente peor. Es un portátil viejito que compré en 2018.',
            options: [
                { id: 'opt3', text: 'Entiendo. ¿Sabe si tiene disco duro mecánico o estado sólido?', nextId: 'hdd_check' },
                { id: 'opt4', text: 'Instale un limpiador de registro.', nextId: 'cleaner_fail' }
            ]
        },
        'hdd_check': {
            id: 'hdd_check',
            speaker: 'Client',
            text: 'Ni idea. ¿Cómo sé eso? Solo sé que suena como una licuadora cuando trabaja.',
            options: [
                { id: 'opt5', text: 'Si suena, es mecánico (HDD). La solución definitiva es cambiarlo por un SSD. Va a volar.', nextId: 'SOLVED' },
                { id: 'opt6', text: 'Deje así, es normal en equipos viejos.', nextId: 'FAILED' }
            ]
        },
        'format_fail': { id: 'format_fail', speaker: 'Client', text: '¿Formatear? Pero pierdo mis fotos. No me parece buena solución así de entrada...', options: [{id: 'f1', text: 'Fin del soporte', nextId: 'FAILED'}] },
        'cleaner_fail': { id: 'cleaner_fail', speaker: 'Client', text: 'Ya instalé dos y sigue igual de lento.', options: [{id: 'f2', text: 'Fin del soporte', nextId: 'FAILED'}] }
    }
  },
  {
    id: 't2',
    subject: 'Sin Internet',
    description: 'Aparece el mundito con un signo de prohibido en la barra.',
    category: 'Network',
    priority: 'High',
    status: 'Open',
    minLevel: 1,
    startNodeId: 'start',
    dialogueTree: {
        'start': {
            id: 'start',
            speaker: 'Client',
            text: 'Ayuda, no tengo internet y necesito enviar un informe ya.',
            options: [
                { id: 'o1', text: '¿Está conectado por cable o Wi-Fi?', nextId: 'wifi_check' },
                { id: 'o2', text: 'Reinicie el router.', nextId: 'router_reboot' }
            ]
        },
        'wifi_check': {
            id: 'wifi_check',
            speaker: 'Client',
            text: 'Por Wi-Fi. Pero mi celular sí tiene internet, es solo el computador.',
            options: [
                { id: 'o3', text: 'Entendido. Vamos a revisar el controlador de red. Oprima Windows+X y abra Administrador de Dispositivos.', nextId: 'driver_check' }
            ]
        },
        'router_reboot': {
             id: 'router_reboot',
             speaker: 'Client',
             text: 'Ya lo hice tres veces y nada. El celular sí conecta.',
             options: [ { id: 'o3', text: 'Ah, entonces es el PC. Revisemos los drivers.', nextId: 'driver_check' } ]
        },
        'driver_check': {
            id: 'driver_check',
            speaker: 'Client',
            text: 'Listo, ya abrió. Veo uno que dice "Intel Wi-Fi" con un triángulo amarillo.',
            options: [
                { id: 'o4', text: 'Ese es el problema. Dele click derecho > Actualizar controlador > Buscar automáticamente.', nextId: 'SOLVED' },
                { id: 'o5', text: 'Deshabilítelo para siempre.', nextId: 'FAILED' }
            ]
        }
    }
  },
  {
    id: 't3',
    subject: 'Error VirtualBox',
    description: 'No me deja crear máquinas de 64 bits.',
    category: 'Virtualization',
    priority: 'Medium',
    status: 'Open',
    minLevel: 2, // Harder ticket
    startNodeId: 'start',
    dialogueTree: {
        'start': {
            id: 'start',
            speaker: 'Client',
            text: 'Instalé el VirtualBox para la tarea, pero solo me deja elegir Windows de 32 bits. Mi PC es nuevo.',
            options: [
                { id: 'o1', text: '¿Su Windows es de 32 bits?', nextId: 'win_ver' },
                { id: 'o2', text: 'Es probable que la virtualización esté desactivada en la BIOS.', nextId: 'bios_sol' }
            ]
        },
        'win_ver': {
            id: 'win_ver',
            speaker: 'Client',
            text: 'No, acabo de revisar en Sistema y dice "Sistema operativo de 64 bits".',
            options: [
                 { id: 'o2', text: 'Entonces es la BIOS. Tiene que entrar y activar VT-x o SVM Mode.', nextId: 'bios_sol' }
            ]
        },
        'bios_sol': {
            id: 'bios_sol',
            speaker: 'Client',
            text: 'Uy, ¿y eso cómo se hace? Me da miedo dañar algo.',
            options: [
                { id: 'final', text: 'Reinicie y oprima F2 o DEL. Busque en "Advanced" o "CPU Config" y ponga Virtualization en [Enabled].', nextId: 'SOLVED' }
            ]
        }
    }
  }
];
