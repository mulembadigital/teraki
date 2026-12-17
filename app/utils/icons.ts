import type { Component } from 'vue'
import {
  Building2,
  ChefHat,
  ClipboardCheck,
  DraftingCompass,
  GraduationCap,
  PaintRoller,
  UtensilsCrossed,
  Wrench,
} from '@lucide/vue'

const map: Record<string, Component> = {
  ClipboardCheck,
  Building2,
  DraftingCompass,
  GraduationCap,
  UtensilsCrossed,
  ChefHat,
  Wrench,
  PaintRoller,
}

export function serviceIcon(name: string): Component {
  return map[name] ?? Building2
}
