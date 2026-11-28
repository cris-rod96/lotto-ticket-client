import { create } from "zustand";
import { persist } from "zustand/middleware";

const calcularFlagsRol = (usuario) => {
  const rolNombre = usuario?.Role?.nombre || usuario?.Rol?.nombre || "";
  const esAdministrador = rolNombre === "ADMINISTRADOR";
  const puntoVentaId = usuario?.PuntoVentaId ?? null;
  const esAdminGeneral = esAdministrador && !puntoVentaId;
  const esAdminPuntoVenta = esAdministrador && Boolean(puntoVentaId);

  return {
    esAdministrador,
    esAdminGeneral,
    esAdminPuntoVenta,
    puntoVentaId,
  };
};

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      esAdministrador: false,
      esAdminGeneral: false,
      esAdminPuntoVenta: false,
      puntoVentaId: null,

      login: (data) =>
        set({
          token: data.token,
          user: data.usuario,
          ...calcularFlagsRol(data.usuario),
        }),

      updateUser: (newData) =>
        set((state) => {
          const updatedUser = { ...state.user, ...newData };
          return {
            user: updatedUser,
            ...calcularFlagsRol(updatedUser),
          };
        }),

      logout: () =>
        set({
          token: null,
          user: null,
          esAdministrador: false,
          esAdminGeneral: false,
          esAdminPuntoVenta: false,
          puntoVentaId: null,
        }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        esAdministrador: state.esAdministrador,
        esAdminGeneral: state.esAdminGeneral,
        esAdminPuntoVenta: state.esAdminPuntoVenta,
        puntoVentaId: state.puntoVentaId,
      }),
    },
  ),
);
