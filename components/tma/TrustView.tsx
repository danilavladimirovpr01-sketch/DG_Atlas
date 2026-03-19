'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Shield, Award, Scale, MapPin, ExternalLink, CheckCircle, Play } from 'lucide-react';

const AWARDS = [
  {
    title: 'Лучшая строительная компания',
    subtitle: 'Премия Urban 2025',
    logo: null,
    logoText: 'URBAN.',
    photo: '/trust/team-awards.webp',
  },
  {
    title: 'Победитель Open Village 2025',
    subtitle: 'Лучший дом — 1 место по мнению посетителей и бизнеса',
    logo: '/trust/open-village-logo.webp',
    photo: '/trust/director-awards.png',
  },
];

const RATINGS = [
  {
    name: 'Яндекс.Карты — Москва',
    url: 'https://yandex.com/maps/org/domgazobeton/85134140285/?ll=37.432070%2C55.822407&z=16',
  },
  {
    name: 'Яндекс.Карты — Санкт-Петербург',
    url: 'https://yandex.com/maps/org/domgazobeton/225306639821/?ll=30.242008%2C59.989914&z=16',
  },
];

export default function TrustView() {
  return (
    <div className="min-h-screen bg-black px-4 py-6 pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/tma"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a1a1a] border border-white/[0.08] hover:bg-[#222] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Проверка надёжности</h1>
          <p className="text-[#666] text-sm font-light">ООО ДОМГАЗОБЕТОН</p>
        </div>
      </div>

      {/* Section: Video */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3 px-1">
          <Play className="w-4 h-4 text-[#FF9800]" />
          <h2 className="text-[#999] text-[11px] font-semibold uppercase tracking-wider">Видео о компании</h2>
        </div>
        <div
          className="rounded-[16px] overflow-hidden border border-white/[0.06]"
          style={{ aspectRatio: '16/9' }}
        >
          <iframe
            src="https://rutube.ru/play/embed/8554928df56958d3304a033744dcdd58"
            className="w-full h-full"
            allow="fullscreen"
            allowFullScreen
            style={{ border: 'none' }}
          />
        </div>
      </div>

      {/* Section: Awards */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3 px-1">
          <Award className="w-4 h-4 text-[#FF9800]" />
          <h2 className="text-[#999] text-[11px] font-semibold uppercase tracking-wider">Награды</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {AWARDS.map((award) => (
            <div
              key={award.title}
              className="min-w-[280px] flex-shrink-0 rounded-[16px] bg-[#0d0d0d] border border-white/[0.08] overflow-hidden"
            >
              <div className="relative w-full h-[180px]">
                <Image
                  src={award.photo}
                  alt={award.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  {award.logo ? (
                    <div className="relative w-8 h-8 flex-shrink-0">
                      <Image
                        src={award.logo}
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : award.logoText ? (
                    <span className="text-white font-black text-[13px] tracking-tight flex-shrink-0">{award.logoText}</span>
                  ) : null}
                  <h3 className="text-white text-[14px] font-semibold leading-tight">{award.title}</h3>
                </div>
                <p className="text-[#666] text-[13px] font-light">{award.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section: Court Check */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3 px-1">
          <Scale className="w-4 h-4 text-[#FF9800]" />
          <h2 className="text-[#999] text-[11px] font-semibold uppercase tracking-wider">Судебная проверка</h2>
        </div>
        <div
          className="rounded-[24px] bg-[#0d0d0d] border border-white/[0.08] p-5"
          style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.4)' }}
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-full bg-[#4cd964]/10 flex items-center justify-center">
              <span className="text-[#4cd964] text-3xl font-bold">0</span>
            </div>
            <div>
              <p className="text-white text-lg font-semibold">Судебных дел</p>
              <p className="text-[#666] text-sm">за всю историю компании</p>
            </div>
          </div>

          <div className="space-y-3 mb-5">
            <div className="flex justify-between items-center">
              <span className="text-[#666] text-sm">ИНН</span>
              <span className="text-white text-sm font-medium">7814802542</span>
            </div>
            <div className="h-px bg-white/[0.06]" />
            <div className="flex justify-between items-center">
              <span className="text-[#666] text-sm">ОГРН</span>
              <span className="text-white text-sm font-medium">1217800200243</span>
            </div>
            <div className="h-px bg-white/[0.06]" />
            <div className="flex justify-between items-center">
              <span className="text-[#666] text-sm">Дата регистрации</span>
              <span className="text-white text-sm font-medium">24.12.2021</span>
            </div>
            <div className="h-px bg-white/[0.06]" />
            <div className="flex justify-between items-center">
              <span className="text-[#666] text-sm">Выручка 2024</span>
              <span className="text-white text-sm font-medium">136.7 млн ₽</span>
            </div>
            <div className="h-px bg-white/[0.06]" />
            <div className="flex justify-between items-center">
              <span className="text-[#666] text-sm">Блокировка счетов</span>
              <span className="inline-flex items-center gap-1.5 text-[#4cd964] text-sm font-medium">
                <CheckCircle className="w-3.5 h-3.5" />
                Нет
              </span>
            </div>
          </div>

          <a
            href="https://www.list-org.com/search?type=all&val=7814802542"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-[12px] bg-white/[0.06] border border-white/[0.08] text-white text-sm font-medium hover:bg-white/[0.1] transition-colors"
          >
            <Shield className="w-4 h-4" />
            Проверить самостоятельно
            <ExternalLink className="w-3.5 h-3.5 text-[#666]" />
          </a>
        </div>
      </div>

      {/* Section: Ratings */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3 px-1">
          <MapPin className="w-4 h-4 text-[#FF9800]" />
          <h2 className="text-[#999] text-[11px] font-semibold uppercase tracking-wider">Отзывы</h2>
        </div>
        <div className="space-y-3">
          {RATINGS.map((rating) => (
            <a
              key={rating.name}
              href={rating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[16px] bg-[#0d0d0d] border border-white/[0.08] p-4 hover:bg-[#111] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FF9800]/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#FF9800]" />
                </div>
                <div>
                  <p className="text-white text-[15px] font-medium">{rating.name}</p>
                  <p className="text-[#666] text-[13px]">Читать отзывы</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#444]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
