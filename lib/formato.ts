const numero = new Intl.NumberFormat("es-PY", { maximumFractionDigits: 0 });

export const guaranies = (monto: number) => `Gs. ${numero.format(monto)}`;
