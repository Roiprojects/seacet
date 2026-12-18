"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Lightbulb, Target, Award, Building2 } from "lucide-react";

const reasonIcons = [Lightbulb, Target, Award, Building2];

export default function AboutAndReasons({
  about,
  reasons,
}: {
  about: { title: string; paragraphs: string[]; ctaHref: string };
  reasons: { title: string; description: string }[];
}) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-16">
        {/* About SEACET Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-royal-700/10 text-royal-700 text-xs font-bold uppercase tracking-widest">
              Our Highlights
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Welcome to S.E.A College of Engineering &amp; Technology
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-[15px]">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href={about.ctaHref || "/about-us"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-900 hover:bg-royal-700 text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <span>Read More About SEACET</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="/assets/images/sliders/slidervtwo/img-02.jpg"
                alt="S.E.A. College of Engineering & Technology Campus"
                className="w-full h-[360px] object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-950/90 to-transparent p-6 text-white">
                <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                  Established 2007 &bull; SEAET
                </p>
                <p className="text-sm font-medium mt-1">
                  Blending modern engineering education with traditional Indian values
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Reasons to Choose Us */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-royal-700">
                Why Choose SEACET
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Four Pillars of Institutional Excellence
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((reason, idx) => {
              const Icon = reasonIcons[idx % reasonIcons.length];
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group bg-ivory-50 hover:bg-navy-900 rounded-2xl p-6 border border-slate-200/80 hover:border-navy-900 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-gold-500 text-navy-900 group-hover:text-white flex items-center justify-center shadow-sm mb-5 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 group-hover:text-white mb-3 transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
