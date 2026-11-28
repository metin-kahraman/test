"use client";
import {
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar,
  Divider,
} from "@mui/material";
import { FC, useState } from "react";
import Grid from "@mui/material/Grid2";
import { useTranslations } from "next-intl";
import ProfileCard from "@/components/ProfilCard";
import WhyChooseUs from "@/components/WhyChooseUs";

// Not: Diş hekimi adları özel isim olduğu için çeviri dosyasında tutuluyor
// (bazı dillerde unvan kısaltmaları değişebilir: Dt. / Dr. vb.)
const doctors = [
  {
    id: 1,
    key: "mehmetSitkiTuncay",
    specialtyKey: "generalDentist",
    universityKey: "hacettepe",
    graduationYear: 2002,
    imageUrl: "/images/dentist/mehmet-sitki-tuncay.jpeg",
  },
  {
    id: 2,
    key: "sibelZeynepArslan",
    specialtyKey: "generalDentist",
    universityKey: "istanbulOkan",
    graduationYear: 2023,
    imageUrl: "/images/dentist/sibel-zeynep-arslan.jpeg",
  },
  {
    id: 3,
    key: "huriyeSudeAvci",
    specialtyKey: "generalDentist",
    universityKey: "istanbulKent",
    graduationYear: 2024,
    imageUrl: "/images/dentist/huriye-sude-avci.jpeg",
  },
  {
    id: 4,
    key: "burcuErdemDemir",
    specialtyKey: "pedodontist",
    universityKey: "suleymanDemirel",
    graduationYear: 2021,
    imageUrl: "/images/dentist/burcu-erdem-demir.jpeg",
  },
] as const;

type Doctor = (typeof doctors)[number];

const DentistPage: FC = () => {
  const t = useTranslations("DentistPage");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleCardClick = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedDoctor(null);
  };

  return (
    <Grid>
      <Grid
        container
        spacing={2}
        sx={{
          padding: "7%",
          justifyContent: "center",
        }}
      >
        {doctors.map((doctor) => (
          <Grid
            size={{ xs: 12, sm: 6, md: 4 }}
            key={doctor.id}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Box
              onClick={() => handleCardClick(doctor)}
              sx={{
                cursor: "pointer",
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <ProfileCard
                imageUrl={doctor.imageUrl}
                name={t(`doctors.${doctor.key}.name`)}
                university={t(`universities.${doctor.universityKey}`)}
                graduationYear={doctor.graduationYear}
                specialty={t(`specialties.${doctor.specialtyKey}`)}
                rating={4.5}
              />
            </Box>
          </Grid>
        ))}
      </Grid>

      <WhyChooseUs />

      <Dialog open={modalOpen} onClose={handleCloseModal} maxWidth="sm" fullWidth>
        {selectedDoctor && (
          <>
            <DialogTitle sx={{ fontWeight: "bold", textAlign: "center" }}>
              {t(`doctors.${selectedDoctor.key}.name`)}
            </DialogTitle>
            <DialogContent dividers>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignSelf: "center",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Avatar
                    src={selectedDoctor.imageUrl}
                    alt={t(`doctors.${selectedDoctor.key}.name`)}
                    sx={{ width: 80, height: 80 }}
                  />
                  <Box>
                    <Typography variant="h6">
                      {t(`specialties.${selectedDoctor.specialtyKey}`)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t(`universities.${selectedDoctor.universityKey}`)} (
                      {selectedDoctor.graduationYear})
                    </Typography>
                  </Box>
                </Box>
                <Divider />
                <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                  {t(`doctors.${selectedDoctor.key}.bio`)}
                </Typography>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button
                color="warning"
                sx={{ color: "white" }}
                onClick={handleCloseModal}
                variant="contained"
              >
                {t("close")}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Grid>
  );
};

export default DentistPage;