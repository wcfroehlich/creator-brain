"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";

import { useAuth } from "@/context/AuthContext";

import {
  getCreatorAssessment,
  createCreatorAssessment,
  updateCreatorAssessment,
} from "@/lib/supabase/assessments";

/* =========================
   TYPES
========================= */

type CreatorAssessment = {
  id: string;

  hours_per_week: number | null;
  experience_level: string | null;
  editing_skill_level: string | null;
  storytelling_skill_level: string | null;
  analytics_skill_level: string | null;

  audio_editing_skill_level: string | null;
  graphic_design_skill_level: string | null;
  marketing_skill_level: string | null;
  seo_skill_level: string | null;
  technical_device_skill_level: string | null;

  monetization_stage: string | null;
  primary_goal: string | null;
  biggest_struggle: string | null;
  content_frequency_goal: string | null;
  life_constraints: string | null;
  burnout_risk_notes: string | null;

  gear_notes: string | null;
  gaming_systems: string | null;
  stream_setup_type: string | null;
  has_capture_card: boolean | null;
  has_external_microphone: boolean | null;
  has_external_camera: boolean | null;
  other_stream_gear: string | null;

  education_level: string | null;
  currently_employed: boolean | null;
  employment_type: string | null;
  hours_worked_per_week: number | null;
  age_range: string | null;
  location_context: string | null;
  family_status: string | null;

  current_income_range: string | null;
  current_expenses_range: string | null;
  business_status: string | null;

  sensitive_context_opted_out: boolean | null;
  sensitive_context_opt_out_reason: string | null;
};

/* =========================
   SHARED OPTIONS
========================= */

const skillOptions = ["Beginner", "Intermediate", "Advanced", "Professional"];

/* =========================
   PAGE COMPONENT
========================= */

export default function CreatorAssessmentPage() {
  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     STATE
  ========================= */

  const [assessmentId, setAssessmentId] = useState<string | null>(null);

  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [editingSkillLevel, setEditingSkillLevel] = useState("");
  const [storytellingSkillLevel, setStorytellingSkillLevel] = useState("");
  const [analyticsSkillLevel, setAnalyticsSkillLevel] = useState("");

  const [audioEditingSkillLevel, setAudioEditingSkillLevel] = useState("");
  const [graphicDesignSkillLevel, setGraphicDesignSkillLevel] = useState("");
  const [marketingSkillLevel, setMarketingSkillLevel] = useState("");
  const [seoSkillLevel, setSeoSkillLevel] = useState("");
  const [technicalDeviceSkillLevel, setTechnicalDeviceSkillLevel] =
    useState("");

  const [monetizationStage, setMonetizationStage] = useState("");
  const [primaryGoal, setPrimaryGoal] = useState("");
  const [biggestStruggle, setBiggestStruggle] = useState("");
  const [contentFrequencyGoal, setContentFrequencyGoal] = useState("");
  const [lifeConstraints, setLifeConstraints] = useState("");
  const [burnoutRiskNotes, setBurnoutRiskNotes] = useState("");

  const [gearNotes, setGearNotes] = useState("");
  const [gamingSystems, setGamingSystems] = useState("");
  const [streamSetupType, setStreamSetupType] = useState("");
  const [hasCaptureCard, setHasCaptureCard] = useState("");
  const [hasExternalMicrophone, setHasExternalMicrophone] = useState("");
  const [hasExternalCamera, setHasExternalCamera] = useState("");
  const [otherStreamGear, setOtherStreamGear] = useState("");

  const [educationLevel, setEducationLevel] = useState("");
  const [currentlyEmployed, setCurrentlyEmployed] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [hoursWorkedPerWeek, setHoursWorkedPerWeek] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [locationContext, setLocationContext] = useState("");
  const [familyStatus, setFamilyStatus] = useState("");

  const [currentIncomeRange, setCurrentIncomeRange] = useState("");
  const [currentExpensesRange, setCurrentExpensesRange] = useState("");
  const [businessStatus, setBusinessStatus] = useState("");

  const [sensitiveContextOptedOut, setSensitiveContextOptedOut] =
    useState(false);
  const [sensitiveContextOptOutReason, setSensitiveContextOptOutReason] =
    useState("");

  const [statusMessage, setStatusMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  /* =========================
     HELPERS
  ========================= */

  function booleanToString(value: boolean | null) {
    if (value === true) return "true";
    if (value === false) return "false";
    return "";
  }

  function stringToBoolean(value: string) {
    if (value === "true") return true;
    if (value === "false") return false;
    return null;
  }

  function numberOrNull(value: string) {
    return value ? Number(value) : null;
  }

  /* =========================
     LOAD ASSESSMENT
  ========================= */

  useEffect(() => {
    async function loadAssessment() {
      if (!user) return;

      const data = await getCreatorAssessment(user.id);

      if (!data) return;

      const assessment = data as CreatorAssessment;

      setAssessmentId(assessment.id);

      setHoursPerWeek(assessment.hours_per_week?.toString() || "");
      setExperienceLevel(assessment.experience_level || "");
      setEditingSkillLevel(assessment.editing_skill_level || "");
      setStorytellingSkillLevel(assessment.storytelling_skill_level || "");
      setAnalyticsSkillLevel(assessment.analytics_skill_level || "");

      setAudioEditingSkillLevel(
        assessment.audio_editing_skill_level || ""
      );
      setGraphicDesignSkillLevel(
        assessment.graphic_design_skill_level || ""
      );
      setMarketingSkillLevel(assessment.marketing_skill_level || "");
      setSeoSkillLevel(assessment.seo_skill_level || "");
      setTechnicalDeviceSkillLevel(
        assessment.technical_device_skill_level || ""
      );

      setMonetizationStage(assessment.monetization_stage || "");
      setPrimaryGoal(assessment.primary_goal || "");
      setBiggestStruggle(assessment.biggest_struggle || "");
      setContentFrequencyGoal(assessment.content_frequency_goal || "");
      setLifeConstraints(assessment.life_constraints || "");
      setBurnoutRiskNotes(assessment.burnout_risk_notes || "");

      setGearNotes(assessment.gear_notes || "");
      setGamingSystems(assessment.gaming_systems || "");
      setStreamSetupType(assessment.stream_setup_type || "");
      setHasCaptureCard(booleanToString(assessment.has_capture_card));
      setHasExternalMicrophone(
        booleanToString(assessment.has_external_microphone)
      );
      setHasExternalCamera(booleanToString(assessment.has_external_camera));
      setOtherStreamGear(assessment.other_stream_gear || "");

      setEducationLevel(assessment.education_level || "");
      setCurrentlyEmployed(booleanToString(assessment.currently_employed));
      setEmploymentType(assessment.employment_type || "");
      setHoursWorkedPerWeek(
        assessment.hours_worked_per_week?.toString() || ""
      );
      setAgeRange(assessment.age_range || "");
      setLocationContext(assessment.location_context || "");
      setFamilyStatus(assessment.family_status || "");

      setCurrentIncomeRange(assessment.current_income_range || "");
      setCurrentExpensesRange(assessment.current_expenses_range || "");
      setBusinessStatus(assessment.business_status || "");

      setSensitiveContextOptedOut(
        assessment.sensitive_context_opted_out || false
      );
      setSensitiveContextOptOutReason(
        assessment.sensitive_context_opt_out_reason || ""
      );
    }

    loadAssessment();
  }, [user]);

  /* =========================
     SAVE ASSESSMENT
  ========================= */

  async function saveAssessment() {
    if (!user) return;

    setIsSaving(true);

    const assessmentData = {
      user_id: user.id,

      hours_per_week: numberOrNull(hoursPerWeek),
      experience_level: experienceLevel || null,
      editing_skill_level: editingSkillLevel || null,
      storytelling_skill_level: storytellingSkillLevel || null,
      analytics_skill_level: analyticsSkillLevel || null,

      audio_editing_skill_level: audioEditingSkillLevel || null,
      graphic_design_skill_level: graphicDesignSkillLevel || null,
      marketing_skill_level: marketingSkillLevel || null,
      seo_skill_level: seoSkillLevel || null,
      technical_device_skill_level: technicalDeviceSkillLevel || null,

      monetization_stage: monetizationStage || null,
      primary_goal: primaryGoal || null,
      biggest_struggle: biggestStruggle || null,
      content_frequency_goal: contentFrequencyGoal || null,
      life_constraints: lifeConstraints || null,
      burnout_risk_notes: burnoutRiskNotes || null,

      gear_notes: gearNotes || null,
      gaming_systems: gamingSystems || null,
      stream_setup_type: streamSetupType || null,
      has_capture_card: stringToBoolean(hasCaptureCard),
      has_external_microphone: stringToBoolean(hasExternalMicrophone),
      has_external_camera: stringToBoolean(hasExternalCamera),
      other_stream_gear: otherStreamGear || null,

      education_level: sensitiveContextOptedOut
        ? null
        : educationLevel || null,
      currently_employed: sensitiveContextOptedOut
        ? null
        : stringToBoolean(currentlyEmployed),
      employment_type: sensitiveContextOptedOut
        ? null
        : employmentType || null,
      hours_worked_per_week: sensitiveContextOptedOut
        ? null
        : numberOrNull(hoursWorkedPerWeek),
      age_range: sensitiveContextOptedOut ? null : ageRange || null,
      location_context: sensitiveContextOptedOut
        ? null
        : locationContext || null,
      family_status: sensitiveContextOptedOut ? null : familyStatus || null,

      current_income_range: sensitiveContextOptedOut
        ? null
        : currentIncomeRange || null,
      current_expenses_range: sensitiveContextOptedOut
        ? null
        : currentExpensesRange || null,
      business_status: sensitiveContextOptedOut
        ? null
        : businessStatus || null,

      sensitive_context_opted_out: sensitiveContextOptedOut,
      sensitive_context_opt_out_reason:
        sensitiveContextOptOutReason || null,
    };

    let result = null;

    if (assessmentId) {
      result = await updateCreatorAssessment(assessmentId, assessmentData);
    } else {
      result = await createCreatorAssessment(assessmentData);
    }

    if (result) {
      setStatusMessage("Creator assessment saved successfully.");

      if (!assessmentId) {
        setAssessmentId(result.id);
      }
    } else {
      setStatusMessage("Failed to save creator assessment.");
    }

    setIsSaving(false);
  }

  /* =========================
     RENDER
  ========================= */

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* =========================
             PAGE HEADER
          ========================= */}

          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Creator Assessment
            </p>

            <h1 className="text-5xl font-bold mb-3">
              Creator Intelligence Profile
            </h1>

            <p className="text-zinc-400 text-lg max-w-2xl">
              Help Creator Brain understand your available time, skill level,
              gear, goals, life context, creative pressure, and creator journey.
            </p>
          </div>

          {statusMessage && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-300">
              {statusMessage}
            </div>
          )}

          {/* =========================
             CREATOR CAPACITY
          ========================= */}

          <DashboardCard title="Creator Capacity">
            <div className="space-y-4">
              <input
                type="number"
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Hours available per week for content creation"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(e.target.value)}
              />

              <textarea
                className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Life constraints, responsibilities, work schedule, family obligations..."
                value={lifeConstraints}
                onChange={(e) => setLifeConstraints(e.target.value)}
              />
            </div>
          </DashboardCard>

          {/* =========================
             CORE CREATOR SKILLS
          ========================= */}

          <DashboardCard title="Core Creator Skills">
            <div className="space-y-4">
              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
              >
                <option value="">Creator experience level</option>
                {skillOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={editingSkillLevel}
                onChange={(e) => setEditingSkillLevel(e.target.value)}
              >
                <option value="">Video editing skill level</option>
                {skillOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={storytellingSkillLevel}
                onChange={(e) => setStorytellingSkillLevel(e.target.value)}
              >
                <option value="">Storytelling skill level</option>
                {skillOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={analyticsSkillLevel}
                onChange={(e) => setAnalyticsSkillLevel(e.target.value)}
              >
                <option value="">Analytics skill level</option>
                {skillOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </DashboardCard>

          {/* =========================
             ADVANCED CREATOR SKILLS
          ========================= */}

          <DashboardCard title="Advanced Creator Skills">
            <div className="space-y-4">
              {[
                ["Audio editing skill level", audioEditingSkillLevel, setAudioEditingSkillLevel],
                ["Graphics / thumbnail skill level", graphicDesignSkillLevel, setGraphicDesignSkillLevel],
                ["Marketing skill level", marketingSkillLevel, setMarketingSkillLevel],
                ["SEO skill level", seoSkillLevel, setSeoSkillLevel],
                ["Technical device skill level", technicalDeviceSkillLevel, setTechnicalDeviceSkillLevel],
              ].map(([label, value, setter]: any) => (
                <select
                  key={label}
                  className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                  value={value}
                  onChange={(e) => setter(e.target.value)}
                >
                  <option value="">{label}</option>
                  {skillOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ))}
            </div>
          </DashboardCard>

          {/* =========================
             GEAR AND STREAMING SETUP
          ========================= */}

          <DashboardCard title="Gear & Streaming Setup">
            <div className="space-y-4">
              <textarea
                className="w-full h-24 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Gear notes: lighting, desk setup, headphones, software, phone, camera setup..."
                value={gearNotes}
                onChange={(e) => setGearNotes(e.target.value)}
              />

              <textarea
                className="w-full h-24 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Gaming systems: PS4, PS5, Xbox, Switch, Switch 2, desktop PC, laptop, phone..."
                value={gamingSystems}
                onChange={(e) => setGamingSystems(e.target.value)}
              />

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={streamSetupType}
                onChange={(e) => setStreamSetupType(e.target.value)}
              >
                <option value="">Stream setup type</option>
                <option value="Direct From Console">Direct from console</option>
                <option value="Capture Card">Via capture card</option>
                <option value="PC Streaming Software">PC streaming software</option>
                <option value="Mobile Streaming">Mobile streaming</option>
                <option value="Not Streaming Yet">Not streaming yet</option>
              </select>

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={hasCaptureCard}
                onChange={(e) => setHasCaptureCard(e.target.value)}
              >
                <option value="">Has capture card?</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={hasExternalMicrophone}
                onChange={(e) => setHasExternalMicrophone(e.target.value)}
              >
                <option value="">Has external microphone?</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={hasExternalCamera}
                onChange={(e) => setHasExternalCamera(e.target.value)}
              >
                <option value="">Has external camera?</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>

              <textarea
                className="w-full h-24 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Other stream gear: lights, green screen, stream deck, mixer, boom arm, extra monitor..."
                value={otherStreamGear}
                onChange={(e) => setOtherStreamGear(e.target.value)}
              />
            </div>
          </DashboardCard>

          {/* =========================
             CREATOR GOALS
          ========================= */}

          <DashboardCard title="Creator Goals">
            <div className="space-y-4">
              <textarea
                className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Primary creator goal"
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value)}
              />

              <textarea
                className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Biggest struggle or frustration"
                value={biggestStruggle}
                onChange={(e) => setBiggestStruggle(e.target.value)}
              />

              <textarea
                className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Ideal posting frequency or schedule"
                value={contentFrequencyGoal}
                onChange={(e) => setContentFrequencyGoal(e.target.value)}
              />
            </div>
          </DashboardCard>

          {/* =========================
             CREATOR WELLNESS
          ========================= */}

          <DashboardCard title="Creator Wellness">
            <div className="space-y-4">
              <textarea
                className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Burnout concerns, stress triggers, motivation issues, creator anxiety..."
                value={burnoutRiskNotes}
                onChange={(e) => setBurnoutRiskNotes(e.target.value)}
              />

              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={monetizationStage}
                onChange={(e) => setMonetizationStage(e.target.value)}
              >
                <option value="">Monetization stage</option>
                <option value="Not Monetized">Not Monetized</option>
                <option value="Early Monetization">Early Monetization</option>
                <option value="Part-Time Income">Part-Time Income</option>
                <option value="Full-Time Creator">Full-Time Creator</option>
              </select>
            </div>
          </DashboardCard>

          {/* =========================
             SENSITIVE CONTEXT OPT OUT
          ========================= */}

          <DashboardCard title="Optional Life, Financial & Business Context">
            <div className="space-y-4">
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-zinc-300">
                <p className="font-semibold text-white mb-2">
                  Why this matters
                </p>

                <p className="text-sm text-zinc-400">
                  These details are optional, but they help Creator Brain
                  evaluate the creator lifestyle more holistically. Time,
                  employment, income pressure, family responsibilities, location,
                  education, and business status can affect what strategies are
                  realistic and sustainable. If you opt out, Creator Brain will
                  remember that choice and avoid using this context.
                </p>
              </div>

              <label className="flex items-center gap-3 text-zinc-300">
                <input
                  type="checkbox"
                  checked={sensitiveContextOptedOut}
                  onChange={(e) =>
                    setSensitiveContextOptedOut(e.target.checked)
                  }
                />
                Opt out of life, financial, and business context
              </label>

              {sensitiveContextOptedOut && (
                <textarea
                  className="w-full h-24 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                  placeholder="Optional: why are you opting out?"
                  value={sensitiveContextOptOutReason}
                  onChange={(e) =>
                    setSensitiveContextOptOutReason(e.target.value)
                  }
                />
              )}

              {!sensitiveContextOptedOut && (
                <div className="space-y-4">
                  <input
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Education level"
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                  />

                  <select
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    value={currentlyEmployed}
                    onChange={(e) => setCurrentlyEmployed(e.target.value)}
                  >
                    <option value="">Currently employed?</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>

                  <input
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Employment type: full-time, part-time, gig work, student..."
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                  />

                  <input
                    type="number"
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Hours worked per week"
                    value={hoursWorkedPerWeek}
                    onChange={(e) => setHoursWorkedPerWeek(e.target.value)}
                  />

                  <input
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Age range"
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value)}
                  />

                  <input
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Location context: city, region, time zone, market..."
                    value={locationContext}
                    onChange={(e) => setLocationContext(e.target.value)}
                  />

                  <input
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Family status or caregiving responsibilities"
                    value={familyStatus}
                    onChange={(e) => setFamilyStatus(e.target.value)}
                  />

                  <input
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Current income range"
                    value={currentIncomeRange}
                    onChange={(e) => setCurrentIncomeRange(e.target.value)}
                  />

                  <input
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    placeholder="Current expenses range"
                    value={currentExpensesRange}
                    onChange={(e) => setCurrentExpensesRange(e.target.value)}
                  />

                  <select
                    className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                    value={businessStatus}
                    onChange={(e) => setBusinessStatus(e.target.value)}
                  >
                    <option value="">Creator business status</option>
                    <option value="Hobbyist">Hobbyist</option>
                    <option value="Sole Proprietor">Sole Proprietor</option>
                    <option value="LLC">LLC</option>
                    <option value="Corporation">Corporation</option>
                    <option value="Not Sure Yet">Not Sure Yet</option>
                  </select>
                </div>
              )}
            </div>
          </DashboardCard>

          {/* =========================
             SAVE BUTTON
          ========================= */}

          <button
            onClick={saveAssessment}
            disabled={isSaving}
            className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save Creator Assessment"}
          </button>
        </div>
      </main>
    </ProtectedRoute>
  );
}